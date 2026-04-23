import type { WorldEngineChatState, WorldSlug } from "../../interfaces/WorldEngine.ts";

export function resolveActiveLocationId(
  chatState: WorldEngineChatState,
  loadedCurrentLocationId?: WorldSlug | null,
): WorldSlug | undefined {
  if (loadedCurrentLocationId) {
    return loadedCurrentLocationId;
  }

  if (chatState.currentLocationId) {
    return chatState.currentLocationId;
  }

  if (chatState.previousLocationId) {
    return chatState.previousLocationId;
  }

  return undefined;
}
