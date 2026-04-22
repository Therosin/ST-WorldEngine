import { assertEquals } from "@std/assert";
import { canMove, getNeighbor, move } from "./navigation.ts";
import type { WorldState } from "../../interfaces/WorldEngine.ts";

const state: WorldState = {
  locationsById: {
    square: {
      kind: "location",
      id: "square",
      title: "Square",
      description: "The center of town.",
    },
    gate: {
      kind: "location",
      id: "gate",
      title: "Gate",
      description: "The north gate.",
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
  currentLocationId: "square",
  warnings: [],
};

Deno.test("canMove returns true only for known connected directions", () => {
  assertEquals(canMove(state, "north"), true);
  assertEquals(canMove(state, "east"), false);
});

Deno.test("getNeighbor returns the connected location doc", () => {
  assertEquals(getNeighbor(state, "north")?.id, "gate");
  assertEquals(getNeighbor(state, "west"), undefined);
});

Deno.test("move updates current location when a neighbor exists", () => {
  const nextState = move(state, "north");
  assertEquals(nextState.currentLocationId, "gate");
});

Deno.test("move leaves the state unchanged when there is no neighbor", () => {
  const nextState = move(state, "east");
  assertEquals(nextState.currentLocationId, "square");
});
