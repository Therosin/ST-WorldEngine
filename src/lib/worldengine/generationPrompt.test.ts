import { assert, assertEquals, assertMatch } from "@std/assert";
import type { WorldState } from "../../interfaces/WorldEngine.ts";
import {
  buildGenerationPrompt,
  replaceTemplateVariables,
} from "./generationPrompt.ts";

const state: WorldState = {
  locationsById: {
    square: {
      kind: "location",
      id: "square",
      title: "Town Square",
      spaceKind: "hub",
      description: "Center of town.",
      tags: ["town"],
      invalidDirections: ["south"],
      atmosphere: ["busy"],
      notableFeatures: ["fountain"],
    },
    gate: {
      kind: "location",
      id: "gate",
      title: "North Gate",
      spaceKind: "path",
      description: "Stone gate with guards.",
      tags: ["gate"],
      atmosphere: ["brisk"],
      notableFeatures: ["stone arch"],
    },
    road: {
      kind: "location",
      id: "road",
      title: "North Road",
      spaceKind: "path",
      description: "A road leading away from town.",
    },
  },
  graph: {
    kind: "graph",
    id: "world-graph",
    title: "Town Graph",
    start: "square",
    currentLocationId: "square",
    nodes: {
      square: {
        id: "square",
        kind: "location",
        connections: {
          north: "gate",
        },
      },
      gate: {
        id: "gate",
        kind: "location",
        connections: {
          north: "road",
          south: "square",
        },
      },
      road: {
        id: "road",
        kind: "location",
        connections: {
          south: "gate",
        },
      },
    },
  },
  currentLocationId: "square",
  warnings: [],
};

Deno.test("replaceTemplateVariables replaces known tokens and preserves unknown", () => {
  const rendered = replaceTemplateVariables(
    "Direction {{requested_direction}} + {{missing_token}}",
    {
      requested_direction: "east",
    },
  );

  assertEquals(rendered, "Direction east + {{missing_token}}");
});

Deno.test("buildGenerationPrompt renders INPUT_JSON and context template", () => {
  const result = buildGenerationPrompt({
    worldState: state,
    requestedDirection: "east",
    previousLocationId: "gate",
    templates: {
      contextInjectionPromptTemplate: "CTX\n{{world_context}}",
      generationPromptTemplate: "GEN\n{{INPUT_JSON}}\n{{requested_direction}}",
    },
    outputSchema: {
      type: "object",
    },
  });

  assertMatch(result.quietPrompt, /CTX/);
  assertMatch(result.quietPrompt, /GEN/);
  assertEquals(result.promptMessages[0]?.role, "system");
  assertEquals(result.promptMessages[1]?.role, "user");
  assertMatch(result.promptMessages[1]?.content, /^Input:/);
  assertMatch(result.quietPrompt, /"requestedDirection": "east"/);
  assertMatch(result.quietPrompt, /"currentLocation"/);
  assertMatch(result.quietPrompt, /"neighbors"/);
  assertMatch(result.quietPrompt, /"spaceKind": "hub"/);
  assertMatch(result.quietPrompt, /"invalidDirections": \[/);
  assertMatch(result.quietPrompt, /"neighbors": \{/);
  assertMatch(result.quietPrompt, /"title": "North Road"/);
  assertMatch(result.quietPrompt, /east/);
});

Deno.test("buildGenerationPrompt provides lowercase and uppercase input tokens", () => {
  const result = buildGenerationPrompt({
    worldState: state,
    requestedDirection: "west",
    templates: {
      contextInjectionPromptTemplate: "{{input_json}}",
      generationPromptTemplate: "{{INPUT_JSON}}",
    },
    outputSchema: {
      type: "object",
    },
  });

  assert(result.variables.input_json.length > 0);
  assertEquals(result.variables.input_json, result.variables.INPUT_JSON);
});
