import type {
  Direction,
  WorldEngineLocationDoc,
  WorldSlug,
  WorldState,
} from "../../interfaces/WorldEngine.ts";

function getCurrentNode(state: WorldState) {
  if (!state.graph || !state.currentLocationId) {
    return undefined;
  }

  return state.graph.nodes[state.currentLocationId];
}

export function getNeighbor(
  state: WorldState,
  direction: Direction,
): WorldEngineLocationDoc | undefined {
  const node = getCurrentNode(state);
  const neighborId = node?.connections[direction];

  if (!neighborId) {
    return undefined;
  }

  return state.locationsById[neighborId];
}

export function getNeighborId(
  state: WorldState,
  direction: Direction,
): WorldSlug | undefined {
  const node = getCurrentNode(state);
  const neighborId = node?.connections[direction];
  return neighborId && state.locationsById[neighborId] ? neighborId : undefined;
}

export function canMove(state: WorldState, direction: Direction): boolean {
  return getNeighborId(state, direction) !== undefined;
}

export function move(
  state: WorldState,
  direction: Direction,
): WorldState {
  const neighborId = getNeighborId(state, direction);
  if (!neighborId) {
    return state;
  }

  return {
    ...state,
    currentLocationId: neighborId,
  };
}
