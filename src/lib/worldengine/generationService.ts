import type {
  Direction,
  WorldEngineLocationDoc,
  WorldSpaceKind,
  WorldState,
} from "../../interfaces/WorldEngine.ts";
import { getWorldEngineSettings } from "../sillytavern/worldEngineSettings.ts";
import { validateWorldEngineDoc } from "./validation.ts";
import {
  type GenerationPromptTemplates,
  buildGenerationPrompt,
} from "./generationPrompt.ts";

interface QuietPromptParams {
  prompt?: string | Array<{ role: string; content: string }>;
  api?: string | null;
  instructOverride?: boolean;
  quietToLoud?: boolean;
  systemPrompt?: string;
  responseLength?: number | null;
  trimNames?: boolean;
  prefill?: string;
  jsonSchema?: Record<string, unknown> | null;
}

export interface LocationGenerationOutput {
  decision: "create" | "none";
  requestedDirection: Direction;
  briefReason: string;
  location: WorldEngineLocationDoc | null;
}

export interface GenerateLocationProposalInput {
  worldState: WorldState;
  requestedDirection: Direction;
  previousLocationId?: string;
  templates?: GenerationPromptTemplates;
  quietPromptOverrides?: Omit<QuietPromptParams, "prompt" | "jsonSchema">;
  generateRaw?: (params: QuietPromptParams) => Promise<string>;
}

export interface GenerateLocationProposalResult {
  ok: boolean;
  value?: LocationGenerationOutput;
  error?: string;
  rawResponse?: string;
  prompt?: string;
}

export const LOCATION_GENERATION_JSON_SCHEMA: Record<string, unknown> = {
  type: "object",
  additionalProperties: false,
  required: ["decision", "requestedDirection", "briefReason", "location"],
  properties: {
    decision: {
      type: "string",
      enum: ["create", "none"],
    },
    requestedDirection: {
      type: "string",
      enum: ["north", "east", "south", "west"],
    },
    briefReason: {
      type: "string",
      minLength: 1,
    },
    location: {
      anyOf: [
        {
          type: "null",
        },
        {
          type: "object",
          additionalProperties: false,
          required: ["id", "title", "spaceKind", "description"],
          properties: {
            id: {
              type: "string",
              minLength: 1,
            },
            title: {
              type: "string",
              minLength: 1,
            },
            spaceKind: {
              type: "string",
              enum: ["room", "interior", "entrance", "building", "path", "hub", "exterior"],
            },
            description: {
              type: "string",
              minLength: 1,
            },
            tags: {
              type: "array",
              items: { type: "string" },
            },
            invalidDirections: {
              type: "array",
              items: {
                type: "string",
                enum: ["north", "east", "south", "west"],
              },
            },
            atmosphere: {
              type: "array",
              items: { type: "string" },
            },
            notableFeatures: {
              type: "array",
              items: { type: "string" },
            },
          },
        },
      ],
    },
  },
};

const VALID_SPACE_KINDS: WorldSpaceKind[] = ["room", "interior", "entrance", "building", "path", "hub", "exterior"];
const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  north: "south",
  east: "west",
  south: "north",
  west: "east",
};

function getDefaultTemplates(): GenerationPromptTemplates {
  const settings = getWorldEngineSettings();
  return {
    generationPromptTemplate: settings.generationPromptTemplate,
    contextInjectionPromptTemplate: settings.contextInjectionPromptTemplate,
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDirection(value: unknown): value is Direction {
  return value === "north" || value === "east" || value === "south" || value === "west";
}

function isSpaceKind(value: unknown): value is WorldSpaceKind {
  return VALID_SPACE_KINDS.includes(value as WorldSpaceKind);
}

function extractJsonFromTextCandidate(candidate: string): Record<string, unknown> | null {
  const trimmed = candidate.trim();
  if (!trimmed) {
    return null;
  }

  const normalized = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  try {
    const parsed = JSON.parse(normalized);
    return isPlainObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function normalizeRawGenerationResponse(response: string): string {
  const parsed = extractJsonFromTextCandidate(response);
  return parsed ? JSON.stringify(parsed) : response;
}

function sanitizeGeneratedLocation(
  location: WorldEngineLocationDoc,
  requestedDirection: Direction,
): WorldEngineLocationDoc {
  const reverseDirection = OPPOSITE_DIRECTION[requestedDirection];
  const invalidDirections = location.invalidDirections?.filter((direction) => direction !== reverseDirection);

  if (
    invalidDirections === undefined ||
    invalidDirections.length === (location.invalidDirections?.length ?? 0)
  ) {
    return location;
  }

  return {
    ...location,
    invalidDirections,
  };
}

export function parseLocationGenerationResponse(
  rawResponse: string,
  requestedDirection: Direction,
  worldState: WorldState,
): GenerateLocationProposalResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawResponse);
  } catch {
    return {
      ok: false,
      error: "Generation response was not valid JSON.",
      rawResponse,
    };
  }

  if (!isPlainObject(parsed)) {
    return {
      ok: false,
      error: "Generation response must be a JSON object.",
      rawResponse,
    };
  }

  const decision = parsed.decision;
  const parsedDirection = parsed.requestedDirection;
  const briefReason = parsed.briefReason;

  if (!(decision === "create" || decision === "none")) {
    return {
      ok: false,
      error: "Generation response must include decision: 'create' | 'none'.",
      rawResponse,
    };
  }

  if (!isDirection(parsedDirection)) {
    return {
      ok: false,
      error: "Generation response requestedDirection must be one of north/east/south/west.",
      rawResponse,
    };
  }

  if (parsedDirection !== requestedDirection) {
    return {
      ok: false,
      error:
        `Generation response direction '${parsedDirection}' did not match requested '${requestedDirection}'.`,
      rawResponse,
    };
  }

  if (typeof briefReason !== "string" || !briefReason.trim()) {
    return {
      ok: false,
      error: "Generation response briefReason must be a non-empty string.",
      rawResponse,
    };
  }

  if (decision === "none") {
    return {
      ok: true,
      value: {
        decision,
        requestedDirection,
        briefReason,
        location: null,
      },
      rawResponse,
    };
  }

  if (!isPlainObject(parsed.location)) {
    return {
      ok: false,
      error: "Generation response must include a location object for decision 'create'.",
      rawResponse,
    };
  }

  const candidateLocationLike = {
    kind: "location",
    ...(parsed.location as Partial<WorldEngineLocationDoc>),
  };

  const locationValidation = validateWorldEngineDoc(candidateLocationLike as never);
  if (!locationValidation.valid) {
    return {
      ok: false,
      error: locationValidation.warning?.message ?? "Generated location failed validation.",
      rawResponse,
    };
  }

  const candidateLocation = sanitizeGeneratedLocation(
    candidateLocationLike as WorldEngineLocationDoc,
    requestedDirection,
  );

  if (!isSpaceKind(candidateLocation.spaceKind)) {
    return {
      ok: false,
      error: "Generated location must include a valid spaceKind.",
      rawResponse,
    };
  }

  if (worldState.locationsById[candidateLocation.id]) {
    return {
      ok: false,
      error: `Generated location id '${candidateLocation.id}' already exists in this world.`,
      rawResponse,
    };
  }

  return {
    ok: true,
    value: {
      decision,
      requestedDirection,
      briefReason,
      location: candidateLocation,
    },
    rawResponse,
  };
}

export async function generateLocationProposal(
  input: GenerateLocationProposalInput,
): Promise<GenerateLocationProposalResult> {
  const templates = input.templates ?? getDefaultTemplates();
  const { quietPrompt, promptMessages } = buildGenerationPrompt({
    worldState: input.worldState,
    requestedDirection: input.requestedDirection,
    previousLocationId: input.previousLocationId,
    templates,
    outputSchema: LOCATION_GENERATION_JSON_SCHEMA,
  });

  const generator = input.generateRaw ??
    ((params: QuietPromptParams) => {
      const context = SillyTavern.getContext();
      if (typeof context.generateRaw !== "function") {
        throw new Error("SillyTavern context does not expose generateRaw.");
      }

      return context.generateRaw(params);
    });

  let rawResponse: string;
  try {
    const rawData = await generator({
      prompt: promptMessages,
      quietToLoud: false,
      ...input.quietPromptOverrides,
    });

    console.log("[WorldEngine] generateRaw payload:", rawData);

    rawResponse = normalizeRawGenerationResponse(rawData);
  } catch (error) {
    return {
      ok: false,
      error: `Raw generation failed: ${error instanceof Error ? error.message : String(error)}`,
      prompt: quietPrompt,
    };
  }

  const parsed = parseLocationGenerationResponse(
    rawResponse,
    input.requestedDirection,
    input.worldState,
  );

  return {
    ...parsed,
    prompt: quietPrompt,
  };
}
