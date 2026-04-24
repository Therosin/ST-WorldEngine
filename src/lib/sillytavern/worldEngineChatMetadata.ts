import type { WorldEngineChatState, WorldSlug } from "../../interfaces/WorldEngine.ts";

export const WORLDENGINE_CHAT_METADATA_KEY = "WorldEngine";
export const WORLDENGINE_LEGACY_DATASOURCE_METADATA_KEY = "worldEngineBookName";

function getContext() {
  return SillyTavern.getContext();
}

function getActiveChatId(): string | undefined {
  const chatId = getContext().getCurrentChatId?.();
  return typeof chatId === "string" && chatId.trim() ? chatId : undefined;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function saveChatMetadata(): void {
  const context = getContext();
  if (typeof context.saveMetadataDebounced === "function") {
    context.saveMetadataDebounced();
  } else if (typeof context.saveMetadata === "function") {
    context.saveMetadata();
  }
}

export function hasActiveChatContext(): boolean {
  return getActiveChatId() !== undefined;
}

export function getWorldEngineChatState(): WorldEngineChatState {
  if (!hasActiveChatContext()) {
    return {};
  }

  const metadata = getContext().chatMetadata;
  const scopedValue = metadata?.[WORLDENGINE_CHAT_METADATA_KEY];
  const legacyDatasourceName = metadata?.[WORLDENGINE_LEGACY_DATASOURCE_METADATA_KEY];

  if (!isPlainObject(scopedValue)) {
    return typeof legacyDatasourceName === "string" && legacyDatasourceName.trim()
      ? { version: 1, datasourceName: legacyDatasourceName.trim() }
      : {};
  }

  const datasourceName = typeof scopedValue.datasourceName === "string" && scopedValue.datasourceName.trim()
    ? scopedValue.datasourceName.trim()
    : typeof legacyDatasourceName === "string" && legacyDatasourceName.trim()
    ? legacyDatasourceName.trim()
    : undefined;
  const currentLocationId = typeof scopedValue.currentLocationId === "string" && scopedValue.currentLocationId.trim()
    ? scopedValue.currentLocationId.trim()
    : undefined;
  const previousLocationId = typeof scopedValue.previousLocationId === "string" && scopedValue.previousLocationId.trim()
    ? scopedValue.previousLocationId.trim()
    : undefined;

  return {
    version: 1,
    datasourceName,
    currentLocationId,
    previousLocationId,
  };
}

export function setWorldEngineChatState(nextState: WorldEngineChatState): void {
  if (!hasActiveChatContext()) {
    return;
  }

  const currentState = getWorldEngineChatState();
  const normalizedNextState: WorldEngineChatState = {
    version: 1,
    datasourceName: nextState.datasourceName,
    currentLocationId: nextState.currentLocationId,
    previousLocationId: nextState.previousLocationId,
  };

  if (
    currentState.datasourceName === normalizedNextState.datasourceName &&
    currentState.currentLocationId === normalizedNextState.currentLocationId &&
    currentState.previousLocationId === normalizedNextState.previousLocationId
  ) {
    return;
  }

  getContext().updateChatMetadata?.({
    [WORLDENGINE_CHAT_METADATA_KEY]: normalizedNextState,
  });
  saveChatMetadata();
}

export function getSelectedWorldEngineBookName(): string | null {
  return getWorldEngineChatState().datasourceName ?? null;
}

export function setSelectedWorldEngineBookName(name: string): void {
  const currentState = getWorldEngineChatState();
  const trimmedName = name.trim();
  setWorldEngineChatState({
    ...currentState,
    datasourceName: trimmedName,
    currentLocationId: currentState.datasourceName === trimmedName
      ? currentState.currentLocationId
      : undefined,
    previousLocationId: currentState.datasourceName === trimmedName
      ? currentState.previousLocationId
      : undefined,
  });
}

export function getCurrentWorldEngineLocationId(): WorldSlug | null {
  return getWorldEngineChatState().currentLocationId ?? null;
}

export function setCurrentWorldEngineLocationId(
  currentLocationId: WorldSlug,
  previousLocationId?: WorldSlug | null,
): void {
  const currentState = getWorldEngineChatState();
  setWorldEngineChatState({
    ...currentState,
    currentLocationId,
    previousLocationId: previousLocationId === undefined
      ? currentState.currentLocationId
      : previousLocationId ?? undefined,
  });
}
