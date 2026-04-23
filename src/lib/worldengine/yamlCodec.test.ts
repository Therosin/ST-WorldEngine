import { assertEquals, assertMatch } from "@std/assert";
import { decodeWorldEngineDoc, encodeWorldEngineDoc } from "./yamlCodec.ts";

Deno.test("decodeWorldEngineDoc parses valid location YAML", () => {
  const yaml = `
kind: location
id: market-square
title: Market Square
spaceKind: hub
invalidDirections:
  - south
description: A bright plaza with market stalls.
tags:
  - civic
  - busy
`;

  const result = decodeWorldEngineDoc(yaml);

  assertEquals(result.warning, undefined);
  assertEquals(result.doc, {
    kind: "location",
    id: "market-square",
    title: "Market Square",
    spaceKind: "hub",
    invalidDirections: ["south"],
    description: "A bright plaza with market stalls.",
    tags: ["civic", "busy"],
  });
});

Deno.test("decodeWorldEngineDoc parses valid graph YAML", () => {
  const yaml = `
kind: graph
id: world-graph
title: Town Graph
start: market-square
nodes:
  market-square:
    id: market-square
    kind: location
    connections:
      north: north-gate
`;

  const result = decodeWorldEngineDoc(yaml);
  assertEquals(result.doc?.kind, "graph");
});

Deno.test("decodeWorldEngineDoc returns a warning for malformed YAML", () => {
  const result = decodeWorldEngineDoc("kind: location\nid: [");
  assertEquals(result.doc, undefined);
  assertMatch(result.warning?.message ?? "", /Failed to parse WorldEngine YAML/i);
});

Deno.test("encodeWorldEngineDoc emits human-readable yaml", () => {
  const yaml = encodeWorldEngineDoc({
    kind: "location",
    id: "dockside",
    title: "Dockside",
    spaceKind: "entrance",
    description: "Fog hangs over the piers.",
    tags: ["harbor"],
  });

  assertMatch(yaml, /kind: location/);
  assertMatch(yaml, /id: dockside/);
  assertMatch(yaml, /title: Dockside/);
  assertMatch(yaml, /spaceKind: entrance/);
});
