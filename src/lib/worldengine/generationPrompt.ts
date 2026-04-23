import type {
  Direction,
  WorldEngineLocationDoc,
  WorldState,
} from "../../interfaces/WorldEngine.ts";

export interface GenerationPromptTemplates {
  generationPromptTemplate: string;
  contextInjectionPromptTemplate: string;
}

export interface GenerationPromptMessage {
  role: "system" | "user";
  content: string;
}

export interface BuildGenerationPromptInput {
  worldState: WorldState;
  requestedDirection: Direction;
  previousLocationId?: string;
  templates: GenerationPromptTemplates;
  outputSchema: Record<string, unknown>;
}

export interface BuildGenerationPromptResult {
  quietPrompt: string;
  promptMessages: GenerationPromptMessage[];
  variables: Record<string, string>;
  inputJson: string;
  worldContextJson: string;
}

function stringifyPretty(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function toLocationSummary(location: WorldEngineLocationDoc | undefined):
  | Record<string, unknown>
  | null {
  if (!location) {
    return null;
  }

  return {
    id: location.id,
    title: location.title,
    spaceKind: location.spaceKind ?? null,
    description: location.description,
    tags: location.tags ?? [],
    invalidDirections: location.invalidDirections ?? [],
    atmosphere: location.atmosphere ?? [],
    notableFeatures: location.notableFeatures ?? [],
  };
}

function getNodeNeighborSummaries(
  state: WorldState,
  locationId: string,
): Record<Direction, Record<string, unknown> | null> {
  const result: Record<Direction, Record<string, unknown> | null> = {
    north: null,
    east: null,
    south: null,
    west: null,
  };

  if (!state.graph) {
    return result;
  }

  const node = state.graph.nodes[locationId];
  if (!node) {
    return result;
  }

  for (const direction of Object.keys(result) as Direction[]) {
    const neighborId = node.connections[direction];
    if (!neighborId) {
      continue;
    }

    const neighbor = state.locationsById[neighborId];
    if (!neighbor) {
      continue;
    }

    result[direction] = toLocationSummary(neighbor);
  }

  return result;
}

function getNeighborSummaries(state: WorldState): Record<Direction, Record<string, unknown> | null> {
  const result: Record<Direction, Record<string, unknown> | null> = {
    north: null,
    east: null,
    south: null,
    west: null,
  };

  if (!state.currentLocationId) {
    return result;
  }

  const directNeighbors = getNodeNeighborSummaries(state, state.currentLocationId);

  for (const direction of Object.keys(result) as Direction[]) {
    const directNeighbor = directNeighbors[direction];
    if (!directNeighbor || typeof directNeighbor.id !== "string") {
      continue;
    }

    result[direction] = {
      ...directNeighbor,
      neighbors: getNodeNeighborSummaries(state, directNeighbor.id),
    };
  }

  return result;
}

function splitTemplateAroundInput(template: string): { before: string; after: string; hasInputToken: boolean } {
  const match = template.match(/{{\s*(INPUT_JSON|input_json)\s*}}/);
  if (!match || match.index === undefined) {
    return {
      before: template,
      after: "",
      hasInputToken: false,
    };
  }

  return {
    before: template.slice(0, match.index),
    after: template.slice(match.index + match[0].length),
    hasInputToken: true,
  };
}

function trimTrailingInputLabel(value: string): string {
  return value.replace(/\n?\s*Input:\s*$/i, "").trim();
}

function trimLeadingOutputLabel(value: string): string {
  return value.replace(/^\s*Output:\s*/i, "").trim();
}

function buildTemplateVariables(input: BuildGenerationPromptInput): {
  variables: Record<string, string>;
  inputJson: string;
  worldContextJson: string;
} {
  const { worldState, previousLocationId, requestedDirection, outputSchema } = input;

  const currentLocation = worldState.currentLocationId
    ? worldState.locationsById[worldState.currentLocationId]
    : undefined;
  const previousLocation = previousLocationId
    ? worldState.locationsById[previousLocationId]
    : undefined;
  const neighbors = getNeighborSummaries(worldState);

  const worldContext = {
    requestedDirection,
    currentLocationId: worldState.currentLocationId ?? null,
    currentLocation: toLocationSummary(currentLocation),
    previousLocationId: previousLocationId ?? null,
    previousLocation: toLocationSummary(previousLocation),
    neighbors,
    warnings: worldState.warnings.map((warning) => warning.message),
  };

  const inputObject = {
    requestedDirection,
    currentLocation: toLocationSummary(currentLocation),
    previousLocation: toLocationSummary(previousLocation),
    neighbors,
    graphCurrentLocationId: worldState.currentLocationId ?? null,
  };

  const outputSchemaJson = stringifyPretty(outputSchema);
  const worldContextJson = stringifyPretty(worldContext);
  const inputJson = stringifyPretty(inputObject);

  const variables: Record<string, string> = {
    requested_direction: requestedDirection,
    current_location_json: stringifyPretty(toLocationSummary(currentLocation)),
    previous_location_json: stringifyPretty(toLocationSummary(previousLocation)),
    neighbors_json: stringifyPretty(neighbors),
    world_context: worldContextJson,
    output_schema_json: outputSchemaJson,
    input_json: inputJson,
    INPUT_JSON: inputJson,
    context_injection: "",
  };

  return {
    variables,
    inputJson,
    worldContextJson,
  };
}

export function replaceTemplateVariables(
  template: string,
  variables: Record<string, string>,
): string {
  return template.replace(/{{\s*([A-Za-z0-9_]+)\s*}}/g, (match, key: string) => {
    if (!(key in variables)) {
      return match;
    }

    return variables[key] ?? "";
  });
}

export function buildGenerationPrompt(
  input: BuildGenerationPromptInput,
): BuildGenerationPromptResult {
  const { templates } = input;
  const { variables, inputJson, worldContextJson } = buildTemplateVariables(input);

  const contextInjection = replaceTemplateVariables(
    templates.contextInjectionPromptTemplate,
    variables,
  ).trim();

  const variablesWithContext: Record<string, string> = {
    ...variables,
    context_injection: contextInjection,
  };

  const templateParts = splitTemplateAroundInput(templates.generationPromptTemplate);

  const generationSystemBody = trimTrailingInputLabel(replaceTemplateVariables(
    templateParts.before,
    variablesWithContext,
  ));
  const generationUserTail = trimLeadingOutputLabel(replaceTemplateVariables(
    templateParts.after,
    variablesWithContext,
  ));

  const systemPrompt = [contextInjection, generationSystemBody].filter(Boolean).join("\n\n").trim();
  const userPrompt = templateParts.hasInputToken
    ? [`Input:\n${inputJson}`, generationUserTail].filter(Boolean).join("\n\n").trim()
    : [`Input:\n${inputJson}`, "Return only the JSON response, with no additional text or explanation."].join("\n\n");

  const promptMessages: GenerationPromptMessage[] = [
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "user",
      content: userPrompt,
    },
  ];
  const quietPrompt = `System:\n${systemPrompt}\n\nUser:\n${userPrompt}`.trim();

  return {
    quietPrompt,
    promptMessages,
    variables: variablesWithContext,
    inputJson,
    worldContextJson,
  };
}
