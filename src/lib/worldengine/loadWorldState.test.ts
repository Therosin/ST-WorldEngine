import { assertEquals } from "@std/assert";
import { loadWorldState, parseWorldEngineEntries } from "./loadWorldState.ts";
import { filterWorldEngineCandidates } from "../sillytavern/worldInfoRepository.ts";
import { createManagedEntry, createSourceLoreEntry } from "./testFixtures.ts";

Deno.test("parseWorldEngineEntries skips malformed managed entries and keeps valid docs", () => {
  const validLocation = createManagedEntry(1, {
    kind: "location",
    id: "square",
    title: "Square",
    description: "The center of town.",
  });

  const malformedYaml = createSourceLoreEntry(
    2,
    "<WorldEngine>\nkind: location\nid: [\n</WorldEngine>\n",
  );

  const duplicateBlocks = createSourceLoreEntry(
    3,
    "<WorldEngine>\nkind: location\nid: one\n</WorldEngine>\n<WorldEngine>\nkind: location\nid: two\n</WorldEngine>",
  );

  const result = parseWorldEngineEntries([validLocation, malformedYaml, duplicateBlocks]);

  assertEquals(result.entries.length, 1);
  assertEquals(result.entries[0].doc.id, "square");
  assertEquals(result.warnings.length, 2);
});

Deno.test("loadWorldState builds resolved world state from normalized source entries", () => {
  const entries = filterWorldEngineCandidates([
    createManagedEntry(1, {
      kind: "location",
      id: "square",
      title: "Square",
      description: "The center of town.",
    }),
    createManagedEntry(2, {
      kind: "location",
      id: "gate",
      title: "Gate",
      description: "The north gate.",
    }),
    createManagedEntry(3, {
      kind: "graph",
      id: "world-graph",
      title: "Town",
      start: "square",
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
            south: "square",
          },
        },
      },
    }),
    createSourceLoreEntry(
      4,
      "normal lore entry",
      ["OtherKey"],
    ),
  ]);

  const result = loadWorldState(entries);

  assertEquals(result.entries.length, 3);
  assertEquals(result.worldState.currentLocationId, "square");
  assertEquals(Object.keys(result.worldState.locationsById).length, 2);
  assertEquals(result.warnings.length, 0);
});

Deno.test("loadWorldState rejects non-trailing blocks with warnings", () => {
  const nonTrailing = createSourceLoreEntry(
    5,
    "<WorldEngine>\nkind: location\nid: square\n</WorldEngine>\nextra text",
  );

  const result = loadWorldState([nonTrailing]);
  assertEquals(result.entries.length, 0);
  assertEquals(result.warnings.some((warning) => warning.code === "non-trailing-block"), true);
});
