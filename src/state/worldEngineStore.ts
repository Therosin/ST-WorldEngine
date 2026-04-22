import type { WorldState } from "../interfaces/WorldEngine.ts";

export interface WorldEngineStore {
  worldState: WorldState | null;
  setWorldState(worldState: WorldState): void;
  clear(): void;
}

export function createWorldEngineStore(): WorldEngineStore {
  let worldState: WorldState | null = null;

  return {
    get worldState() {
      return worldState;
    },
    setWorldState(nextWorldState) {
      worldState = nextWorldState;
    },
    clear() {
      worldState = null;
    },
  };
}
