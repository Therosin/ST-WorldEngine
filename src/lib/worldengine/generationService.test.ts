import { assertEquals, assertMatch } from "@std/assert";
import type { WorldState } from "../../interfaces/WorldEngine.ts";
import {
  generateLocationProposal,
  parseLocationGenerationResponse,
} from "./generationService.ts";

const state: WorldState = {
  locationsById: {
    square: {
      kind: "location",
      id: "square",
      title: "Square",
      description: "Town center.",
    },
  },
  graph: {
    kind: "graph",
    id: "world-graph",
    title: "Town",
    start: "square",
    currentLocationId: "square",
    nodes: {
      square: {
        id: "square",
        kind: "location",
        connections: {},
      },
    },
  },
  currentLocationId: "square",
  warnings: [],
};

Deno.test("parseLocationGenerationResponse accepts decision none", () => {
  const result = parseLocationGenerationResponse(
    JSON.stringify({
      decision: "none",
      requestedDirection: "east",
      briefReason: "No meaningful expansion here.",
      location: null,
    }),
    "east",
    state,
  );

  assertEquals(result.ok, true);
  assertEquals(result.value?.decision, "none");
  assertEquals(result.value?.location, null);
});

Deno.test("parseLocationGenerationResponse rejects mismatched direction", () => {
  const result = parseLocationGenerationResponse(
    JSON.stringify({
      decision: "none",
      requestedDirection: "north",
      briefReason: "No.",
      location: null,
    }),
    "east",
    state,
  );

  assertEquals(result.ok, false);
  assertMatch(result.error ?? "", /did not match requested/i);
});

Deno.test("parseLocationGenerationResponse accepts valid create payload", () => {
  const result = parseLocationGenerationResponse(
    JSON.stringify({
      decision: "create",
      requestedDirection: "east",
      briefReason: "A side street should continue here.",
      location: {
        id: "east-lane",
        title: "East Lane",
        spaceKind: "path",
        description: "A narrow lane heading east.",
        tags: ["street"],
        atmosphere: ["windy"],
        notableFeatures: ["hanging sign"],
      },
    }),
    "east",
    state,
  );

  assertEquals(result.ok, true);
  assertEquals(result.value?.location?.id, "east-lane");
  assertEquals(result.value?.location?.kind, "location");
});

Deno.test("parseLocationGenerationResponse strips reverse-path invalidation from generated locations", () => {
  const result = parseLocationGenerationResponse(
    JSON.stringify({
      decision: "create",
      requestedDirection: "north",
      briefReason: "A connective outdoor segment is plausible here.",
      location: {
        id: "north-lane",
        title: "North Lane",
        spaceKind: "path",
        description: "A narrow lane continues north.",
        tags: ["outdoors"],
        invalidDirections: ["south", "east"],
        atmosphere: ["quiet"],
        notableFeatures: ["arching branches"],
      },
    }),
    "north",
    state,
  );

  assertEquals(result.ok, true);
  assertEquals(result.value?.location?.invalidDirections, ["east"]);
});

Deno.test("generateLocationProposal calls generateRaw without schema-mode forcing and parses response", async () => {
  let capturedPrompt: Array<{ role: string; content: string }> = [];
  let capturedSchema: Record<string, unknown> | null | undefined;

  const result = await generateLocationProposal({
    worldState: state,
    requestedDirection: "east",
    templates: {
      contextInjectionPromptTemplate: "CTX {{world_context}}",
      generationPromptTemplate: "GEN {{INPUT_JSON}}",
    },
    generateRaw: (params) => {
      capturedPrompt = Array.isArray(params.prompt) ? params.prompt : [];
      capturedSchema = params.jsonSchema;
      return Promise.resolve(JSON.stringify({
        decision: "none",
        requestedDirection: "east",
        briefReason: "Not enough signal to expand.",
        location: null,
      }));
    },
  });

  assertEquals(result.ok, true);
  assertEquals(capturedPrompt[0]?.role, "system");
  assertEquals(capturedPrompt[1]?.role, "user");
  assertMatch(capturedPrompt[0]?.content ?? "", /CTX/);
  assertMatch(capturedPrompt[0]?.content ?? "", /GEN/);
  assertMatch(capturedPrompt[1]?.content ?? "", /"requestedDirection": "east"/);
  assertEquals(capturedSchema, undefined);
  assertEquals(result.value?.decision, "none");
});

Deno.test("generateLocationProposal parses fenced JSON string responses", async () => {
  const result = await generateLocationProposal({
    worldState: state,
    requestedDirection: "north",
    templates: {
      contextInjectionPromptTemplate: "CTX {{world_context}}",
      generationPromptTemplate: "GEN {{INPUT_JSON}}",
    },
    generateRaw: () =>
      Promise.resolve(`\`\`\`json
{
  "decision": "none",
  "requestedDirection": "north",
  "briefReason": "No significant location is expected north of Summerside University.",
  "location": null
}
\`\`\``),
  });

  assertEquals(result.ok, true);
  assertEquals(result.value?.decision, "none");
  assertEquals(result.value?.requestedDirection, "north");
  assertEquals(result.value?.location, null);
});

Deno.test("generateLocationProposal accepts plain JSON string responses", async () => {
  const result = await generateLocationProposal({
    worldState: state,
    requestedDirection: "north",
    templates: {
      contextInjectionPromptTemplate: "CTX {{world_context}}",
      generationPromptTemplate: "GEN {{INPUT_JSON}}",
    },
    generateRaw: () =>
      Promise.resolve(JSON.stringify({
        decision: "create",
        requestedDirection: "north",
        briefReason: "A lane branches off the square here.",
        location: {
          id: "north-lane",
          title: "North Lane",
          spaceKind: "path",
          description: "A narrow lane heading north.",
          tags: ["street"],
          atmosphere: ["windy"],
          notableFeatures: ["hanging sign"],
        },
      })),
  });

  assertEquals(result.ok, true);
  assertEquals(result.value?.decision, "create");
  assertEquals(result.value?.requestedDirection, "north");
  assertEquals(result.value?.location?.id, "north-lane");
});
