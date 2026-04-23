import { assertEquals } from "@std/assert";
import { buildWorldState, pruneWorldGraphForDeletedLocation } from "./graphService.ts";

const townSquare = {
  source: {
    entryId: 1,
    keys: ["WorldEngine"],
    comment: "Town Square",
    content: "",
  },
  prefixText: "",
  yamlText: "",
  doc: {
    kind: "location" as const,
    id: "town-square",
    title: "Town Square",
    description: "The town center.",
  },
};

const northGate = {
  source: {
    entryId: 2,
    keys: ["WorldEngine"],
    comment: "North Gate",
    content: "",
  },
  prefixText: "",
  yamlText: "",
  doc: {
    kind: "location" as const,
    id: "north-gate",
    title: "North Gate",
    description: "The road north.",
  },
};

Deno.test("buildWorldState assembles a valid graph and current location", () => {
  const graphEntry = {
    source: {
      entryId: 3,
      keys: ["WorldEngine"],
      comment: "Graph",
      content: "",
    },
    prefixText: "",
    yamlText: "",
    doc: {
      kind: "graph" as const,
      id: "world-graph" as const,
      title: "Town",
      start: "town-square",
      currentLocationId: "north-gate",
      nodes: {
        "town-square": {
          id: "town-square",
          kind: "location" as const,
          connections: {
            north: "north-gate",
          },
        },
        "north-gate": {
          id: "north-gate",
          kind: "location" as const,
          connections: {
            south: "town-square",
          },
        },
      },
    },
  };

  const result = buildWorldState([townSquare, northGate, graphEntry]);

  assertEquals(result.worldState.currentLocationId, "north-gate");
  assertEquals(Object.keys(result.worldState.locationsById), ["town-square", "north-gate"]);
  assertEquals(result.worldState.warnings.length, 0);
});

Deno.test("buildWorldState warns when graph is missing", () => {
  const result = buildWorldState([townSquare]);
  assertEquals(result.worldState.graph, undefined);
  assertEquals(result.worldState.warnings[0]?.code, "missing-graph");
});

Deno.test("buildWorldState warns on duplicate location ids", () => {
  const duplicateSquare = {
    ...townSquare,
    source: { ...townSquare.source, entryId: 9 },
  };

  const result = buildWorldState([townSquare, duplicateSquare]);
  assertEquals(result.worldState.warnings.some((warning) => warning.code === "duplicate-id"), true);
});

Deno.test("buildWorldState warns for missing graph references and falls back to start", () => {
  const graphEntry = {
    source: {
      entryId: 10,
      keys: ["WorldEngine"],
      comment: "Graph",
      content: "",
    },
    prefixText: "",
    yamlText: "",
    doc: {
      kind: "graph" as const,
      id: "world-graph" as const,
      title: "Town",
      start: "town-square",
      currentLocationId: "missing-place",
      nodes: {
        "town-square": {
          id: "town-square",
          kind: "location" as const,
          connections: {
            east: "missing-place",
          },
        },
      },
    },
  };

  const result = buildWorldState([townSquare, graphEntry]);
  assertEquals(result.worldState.currentLocationId, "town-square");
  assertEquals(result.worldState.warnings.some((warning) => warning.code === "missing-location"), true);
});

Deno.test("buildWorldState warns when multiple graph documents are present", () => {
  const graphEntry = {
    source: {
      entryId: 11,
      keys: ["WorldEngine"],
      comment: "Graph 1",
      content: "",
    },
    prefixText: "",
    yamlText: "",
    doc: {
      kind: "graph" as const,
      id: "world-graph" as const,
      title: "Town",
      start: "town-square",
      nodes: {},
    },
  };

  const secondGraphEntry = {
    ...graphEntry,
    source: { ...graphEntry.source, entryId: 12 },
  };

  const result = buildWorldState([townSquare, graphEntry, secondGraphEntry]);
  assertEquals(result.worldState.warnings.some((warning) => warning.code === "multiple-graphs"), true);
});

Deno.test("pruneWorldGraphForDeletedLocation removes the node and prunes links", () => {
  const graph = {
    kind: "graph" as const,
    id: "world-graph" as const,
    title: "Town",
    start: "town-square",
    currentLocationId: "north-gate",
    nodes: {
      "town-square": {
        id: "town-square",
        kind: "location" as const,
        connections: {
          north: "north-gate",
        },
      },
      "north-gate": {
        id: "north-gate",
        kind: "location" as const,
        connections: {
          south: "town-square",
        },
      },
    },
  };

  const pruned = pruneWorldGraphForDeletedLocation(graph, "north-gate");

  assertEquals(pruned?.currentLocationId, "town-square");
  assertEquals(Object.keys(pruned?.nodes ?? {}), ["town-square"]);
  assertEquals(pruned?.nodes["town-square"].connections.north, null);
});

Deno.test("pruneWorldGraphForDeletedLocation blocks deleting the start node", () => {
  const graph = {
    kind: "graph" as const,
    id: "world-graph" as const,
    title: "Town",
    start: "town-square",
    nodes: {
      "town-square": {
        id: "town-square",
        kind: "location" as const,
        connections: {},
      },
    },
  };

  const pruned = pruneWorldGraphForDeletedLocation(graph, "town-square");

  assertEquals(pruned, null);
});

Deno.test("pruneWorldGraphForDeletedLocation ignores a missing fallback location", () => {
  const graph = {
    kind: "graph" as const,
    id: "world-graph" as const,
    title: "Town",
    start: "town-square",
    currentLocationId: "north-gate",
    nodes: {
      "town-square": {
        id: "town-square",
        kind: "location" as const,
        connections: {},
      },
      "north-gate": {
        id: "north-gate",
        kind: "location" as const,
        connections: {},
      },
    },
  };

  const pruned = pruneWorldGraphForDeletedLocation(graph, "north-gate", "old-room");

  assertEquals(pruned?.currentLocationId, "town-square");
  assertEquals(Object.keys(pruned?.nodes ?? {}), ["town-square"]);
});
