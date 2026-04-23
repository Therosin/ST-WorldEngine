import { assertEquals } from "@std/assert";
import {
  hasWorldEngineGraphDocument,
  isValidWorldEngineDatasourceName,
  normalizeWorldInfoEntries,
} from "./datasource.ts";
import { createManagedEntry, createSourceLoreEntry } from "./testFixtures.ts";
import { deleteWorldEngineLocation } from "../sillytavern/worldEngineDatasource.ts";
import { loadWorldState } from "./loadWorldState.ts";

function createLoadedBook(entries: Record<string, unknown>) {
  return { entries };
}

function createBookEntry(uid: number, comment: string, content: string) {
  return {
    uid,
    key: ["WorldEngine"],
    keysecondary: [],
    comment,
    content,
    constant: false,
    vectorized: false,
    selective: true,
    selectiveLogic: 0,
    addMemo: false,
    order: 100,
    position: 0,
    disable: false,
    ignoreBudget: false,
    excludeRecursion: false,
    preventRecursion: false,
    matchPersonaDescription: false,
    matchCharacterDescription: false,
    matchCharacterPersonality: false,
    matchCharacterDepthPrompt: false,
    matchScenario: false,
    matchCreatorNotes: false,
    delayUntilRecursion: 0,
    probability: 100,
    useProbability: true,
    depth: 4,
    outletName: "",
    group: "",
    groupOverride: false,
    groupWeight: 100,
    scanDepth: null,
    caseSensitive: null,
    matchWholeWords: null,
    useGroupScoring: null,
    automationId: "",
    role: 0,
    sticky: null,
    cooldown: null,
    delay: null,
    triggers: [],
    displayIndex: uid,
  };
}

function createManagedBookEntry(
  uid: number,
  doc: Parameters<typeof createManagedEntry>[1],
) {
  const managedEntry = createManagedEntry(uid, doc);
  return createBookEntry(uid, managedEntry.comment, managedEntry.content);
}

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

Deno.test("deleteWorldEngineLocation removes a location and prunes its graph links", async () => {
  const savedBooks: unknown[] = [];
  const book = createLoadedBook({
    "0": createManagedBookEntry(
      0,
      {
        kind: "location",
        id: "square",
        title: "Square",
        description: "Town center.",
      },
    ),
    "1": createManagedBookEntry(
      1,
      {
        kind: "location",
        id: "gate",
        title: "Gate",
        description: "North gate.",
      },
    ),
    "2": createManagedBookEntry(
      2,
      {
        kind: "graph",
        id: "world-graph",
        title: "Town",
        start: "square",
        currentLocationId: "gate",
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
      },
    ),
  });

  const originalSillyTavern = globalThis.SillyTavern;
  globalThis.SillyTavern = {
    getContext: () => ({
      loadWorldInfo: () => Promise.resolve(structuredClone(book)),
      saveWorldInfo: (_name: string, data: unknown) => {
        savedBooks.push(structuredClone(data));
        return Promise.resolve();
      },
    }),
  } as unknown as typeof globalThis.SillyTavern;

  try {
    const nextCurrentLocationId = await deleteWorldEngineLocation("Town-WorldEngine", "gate");
    assertEquals(nextCurrentLocationId, "square");
    assertEquals(savedBooks.length, 1);

    const normalizedEntries = normalizeWorldInfoEntries(savedBooks[0]);
    const result = loadWorldState(normalizedEntries);

    assertEquals(result.worldState.locationsById.gate, undefined);
    assertEquals(result.worldState.currentLocationId, "square");
    assertEquals(result.warnings.some((warning) => warning.code === "missing-location"), false);
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});

Deno.test("deleteWorldEngineLocation honors an explicit fallback current location", async () => {
  const savedBooks: unknown[] = [];
  const book = createLoadedBook({
    "0": createManagedBookEntry(
      0,
      {
        kind: "location",
        id: "square",
        title: "Square",
        description: "Town center.",
      },
    ),
    "1": createManagedBookEntry(
      1,
      {
        kind: "location",
        id: "gate",
        title: "Gate",
        description: "North gate.",
      },
    ),
    "2": createManagedBookEntry(
      2,
      {
        kind: "graph",
        id: "world-graph",
        title: "Town",
        start: "square",
        currentLocationId: "gate",
        nodes: {
          square: {
            id: "square",
            kind: "location",
            connections: {},
          },
          gate: {
            id: "gate",
            kind: "location",
            connections: {},
          },
        },
      },
    ),
  });

  const originalSillyTavern = globalThis.SillyTavern;
  globalThis.SillyTavern = {
    getContext: () => ({
      loadWorldInfo: () => Promise.resolve(structuredClone(book)),
      saveWorldInfo: (_name: string, data: unknown) => {
        savedBooks.push(structuredClone(data));
        return Promise.resolve();
      },
    }),
  } as typeof globalThis.SillyTavern;

  try {
    const nextCurrentLocationId = await deleteWorldEngineLocation("Town-WorldEngine", "gate", "square");
    assertEquals(nextCurrentLocationId, "square");
    assertEquals(savedBooks.length, 1);
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});

Deno.test("deleteWorldEngineLocation ignores a missing fallback current location", async () => {
  const savedBooks: unknown[] = [];
  const book = createLoadedBook({
    "0": createManagedBookEntry(
      0,
      {
        kind: "location",
        id: "square",
        title: "Square",
        description: "Town center.",
      },
    ),
    "1": createManagedBookEntry(
      1,
      {
        kind: "location",
        id: "gate",
        title: "Gate",
        description: "North gate.",
      },
    ),
    "2": createManagedBookEntry(
      2,
      {
        kind: "graph",
        id: "world-graph",
        title: "Town",
        start: "square",
        currentLocationId: "gate",
        nodes: {
          square: {
            id: "square",
            kind: "location",
            connections: {},
          },
          gate: {
            id: "gate",
            kind: "location",
            connections: {},
          },
        },
      },
    ),
  });

  const originalSillyTavern = globalThis.SillyTavern;
  globalThis.SillyTavern = {
    getContext: () => ({
      loadWorldInfo: () => Promise.resolve(structuredClone(book)),
      saveWorldInfo: (_name: string, data: unknown) => {
        savedBooks.push(structuredClone(data));
        return Promise.resolve();
      },
    }),
  } as unknown as typeof globalThis.SillyTavern;

  try {
    const nextCurrentLocationId = await deleteWorldEngineLocation("Town-WorldEngine", "gate", "old-room");
    assertEquals(nextCurrentLocationId, "square");
    assertEquals(savedBooks.length, 1);

    const normalizedEntries = normalizeWorldInfoEntries(savedBooks[0]);
    const result = loadWorldState(normalizedEntries);
    assertEquals(result.worldState.currentLocationId, "square");
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});

Deno.test("deleteWorldEngineLocation blocks deleting the start location", async () => {
  const savedBooks: unknown[] = [];
  const book = createLoadedBook({
    "0": createManagedBookEntry(
      0,
      {
        kind: "location",
        id: "square",
        title: "Square",
        description: "Town center.",
      },
    ),
    "1": createManagedBookEntry(
      1,
      {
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
      },
    ),
  });

  const originalSillyTavern = globalThis.SillyTavern;
  globalThis.SillyTavern = {
    getContext: () => ({
      loadWorldInfo: () => Promise.resolve(structuredClone(book)),
      saveWorldInfo: (_name: string, data: unknown) => {
        savedBooks.push(structuredClone(data));
        return Promise.resolve();
      },
    }),
  } as unknown as typeof globalThis.SillyTavern;

  try {
    const nextCurrentLocationId = await deleteWorldEngineLocation("Town-WorldEngine", "square");
    assertEquals(nextCurrentLocationId, null);
    assertEquals(savedBooks.length, 0);
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});
