import { assertEquals, assertMatch } from "@std/assert";
import { validateWorldEngineDoc } from "./validation.ts";

Deno.test("validateWorldEngineDoc rejects documents with missing kind", () => {
  const result = validateWorldEngineDoc({ id: "square" } as never);
  assertEquals(result.valid, false);
  assertMatch(result.warning?.message ?? "", /must use one of/i);
});

Deno.test("validateWorldEngineDoc rejects locations missing required fields", () => {
  const result = validateWorldEngineDoc({
    kind: "location",
    id: "square",
    title: "",
    description: "",
  });

  assertEquals(result.valid, false);
  assertMatch(result.warning?.message ?? "", /missing a title/i);
});

Deno.test("validateWorldEngineDoc rejects invalid graph id", () => {
  const result = validateWorldEngineDoc({
    kind: "graph",
    id: "bad-graph",
    title: "Bad Graph",
    start: "square",
    nodes: {},
  } as never);

  assertEquals(result.valid, false);
  assertMatch(result.warning?.message ?? "", /must use id 'world-graph'/i);
});

Deno.test("validateWorldEngineDoc rejects invalid graph connection shapes", () => {
  const result = validateWorldEngineDoc({
    kind: "graph",
    id: "world-graph",
    title: "Town",
    start: "square",
    nodes: {
      square: {
        id: "square",
        kind: "location",
        connections: {
          upward: "tower",
        },
      },
    },
  } as never);

  assertEquals(result.valid, false);
  assertMatch(result.warning?.message ?? "", /invalid direction/i);
});

Deno.test("validateWorldEngineDoc accepts valid graph docs", () => {
  const result = validateWorldEngineDoc({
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
    },
  });

  assertEquals(result.valid, true);
});
