import { assertEquals } from "@std/assert";
import {
  hasWorldEngineGraphDocument,
  isValidWorldEngineDatasourceName,
  normalizeWorldInfoEntries,
} from "./datasource.ts";
import { createManagedEntry, createSourceLoreEntry } from "./testFixtures.ts";

Deno.test("isValidWorldEngineDatasourceName requires the WorldEngine suffix", () => {
  assertEquals(isValidWorldEngineDatasourceName("Test-WorldEngine"), true);
  assertEquals(isValidWorldEngineDatasourceName("Test-Worldengine"), false);
  assertEquals(isValidWorldEngineDatasourceName("Test"), false);
});

Deno.test("normalizeWorldInfoEntries converts loaded book entries into SourceLoreEntry values", () => {
  const entries = normalizeWorldInfoEntries({
    entries: {
      "0": {
        uid: 42,
        key: ["WorldEngine", "Square"],
        comment: "Town Square",
        content: "Entry content",
      },
    },
  });

  assertEquals(entries, [
    {
      entryId: 42,
      keys: ["WorldEngine", "Square"],
      comment: "Town Square",
      content: "Entry content",
    },
  ]);
});

Deno.test("normalizeWorldInfoEntries returns an empty array for unsupported shapes", () => {
  assertEquals(normalizeWorldInfoEntries(null), []);
  assertEquals(normalizeWorldInfoEntries({ entries: {} }), []);
});

Deno.test("hasWorldEngineGraphDocument detects valid or malformed graph docs without requiring a usable graph", () => {
  const validGraph = createManagedEntry(1, {
    kind: "graph",
    id: "world-graph",
    title: "Town",
    start: "square",
    nodes: {
      square: {
        id: "square",
        kind: "location",
        connections: {},
      },
    },
  });

  const invalidGraph = createSourceLoreEntry(
    2,
    "<WorldEngine>\nkind: graph\nid: world-graph\ntitle: Broken\nstart: square\nnodes: []\n</WorldEngine>\n",
  );

  const locationOnly = createManagedEntry(3, {
    kind: "location",
    id: "square",
    title: "Square",
    description: "Town center",
  });

  assertEquals(hasWorldEngineGraphDocument([locationOnly]), false);
  assertEquals(hasWorldEngineGraphDocument([locationOnly, validGraph]), true);
  assertEquals(hasWorldEngineGraphDocument([locationOnly, invalidGraph]), true);
});
