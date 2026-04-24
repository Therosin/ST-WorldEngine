import React from "react";
import { createRoot, type Root } from "react-dom/client";
import "./styles/worldengine.scss";
import WorldEnginePanel, {
  type WorldEnginePanelProps,
} from "./components/runtime/WorldEnginePanel.tsx";
import WorldEngineSettingsPanel from "./components/settings/WorldEngineSettingsPanel.tsx";
import WorldEngineEditorPopup from "./components/authoring/WorldEngineEditorPopup.tsx";
import type { WorldEngineLocationDoc, WorldGraphDoc, WorldGraphNode } from "./interfaces/WorldEngine.ts";
import {
  getWorldEngineSettings,
  initializeWorldEngineSettings,
  subscribeWorldEngineSettings,
} from "./lib/sillytavern/worldEngineSettings.ts";
import {
  getWorldEngineChatState,
  getSelectedWorldEngineBookName,
  hasActiveChatContext,
  setCurrentWorldEngineLocationId,
  setSelectedWorldEngineBookName,
} from "./lib/sillytavern/worldEngineChatMetadata.ts";
import {
  loadSelectedWorldEngineDatasource,
  loadWorldInfoBookByName,
  deleteWorldEngineLocation,
  saveWorldEngineLocation,
  saveWorldEngineGraph,
} from "./lib/sillytavern/worldEngineDatasource.ts";
import { resolveActiveLocationId } from "./lib/worldengine/locationHistory.ts";
import { isValidWorldEngineDatasourceName } from "./lib/worldengine/datasource.ts";
import { canMove, getNeighbor, move } from "./lib/worldengine/navigation.ts";
import { generateLocationProposal } from "./lib/worldengine/generationService.ts";
import { buildContextInjectionPrompt } from "./lib/worldengine/generationPrompt.ts";
import type { Direction, WorldState } from "./interfaces/WorldEngine.ts";

const MENU_ENTRY_ID = "option_worldengine_viewer";
const MENU_INSERT_AFTER_SELECTOR = "#option_select_chat";
const POPOUT_ID = "worldenginePopout";
const POPOUT_CONTENT_ID = "worldenginePopoutContent";
const POPOUT_HEADER_ID = "worldenginePopoutHeader";
const POPOUT_CLOSE_ID = "worldenginePopoutClose";
const SETTINGS_ID = "worldengine-settings-root";
const SETTINGS_MOUNT_SELECTOR = "#extensions_settings";
const CONTEXT_EXTENSION_PROMPT_KEY = "worldengine-current-location";
const EXTENSION_PROMPT_TYPE_IN_CHAT = 1;
const EXTENSION_PROMPT_ROLE_SYSTEM = 0;
const CHAT_RELOAD_DEBOUNCE_MS = 50;

let panelRoot: Root | null = null;
let settingsRoot: Root | null = null;
let panelSettingsUnsubscribe: (() => void) | null = null;
let chatEventBindingsInitialized = false;
let activeLoadToken = 0;
let currentWorldState: WorldState | null = null;
let isGenerationInFlight = false;
let activeContextPromptToken = 0;
let scheduledChatReloadHandle: number | null = null;
let isSillyTavernReady = false;
let lastAppliedContextPrompt = {
  chatId: undefined as string | undefined,
  prompt: "",
};
let panelViewModel: WorldEnginePanelProps = {
  enabled: true,
  runtimeStatus: "no-datasource",
  contextInjectionActive: false,
};

const ALL_DIRECTIONS: Direction[] = ["north", "east", "south", "west"];
const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  north: "south",
  east: "west",
  south: "north",
  west: "east",
};

function getAvailableDirections(state: WorldState | null): Direction[] {
  if (!state) {
    return [];
  }
  return ALL_DIRECTIONS.filter((dir) => canMove(state, dir));
}

function getNeighborNames(state: WorldState | null): Partial<Record<Direction, string>> {
  if (!state || !state.graph || !state.currentLocationId) {
    return {};
  }
  const node = state.graph.nodes[state.currentLocationId];
  if (!node) {
    return {};
  }
  const result: Partial<Record<Direction, string>> = {};
  for (const dir of ALL_DIRECTIONS) {
    const neighbor = getNeighbor(state, dir);
    if (neighbor) {
      result[dir] = neighbor.title;
    }
  }
  return result;
}

function canGenerateDirection(state: WorldState | null, direction: Direction): boolean {
  if (!state?.currentLocationId) {
    return false;
  }

  if (canMove(state, direction)) {
    return false;
  }

  const currentLocation = state.locationsById[state.currentLocationId];
  return !currentLocation?.invalidDirections?.includes(direction);
}

function getGeneratableDirections(state: WorldState | null): Direction[] {
  if (!state) {
    return [];
  }

  return ALL_DIRECTIONS.filter((direction) => canGenerateDirection(state, direction));
}

function buildGeneratedGraph(
  state: WorldState,
  location: WorldEngineLocationDoc,
  requestedDirection: Direction,
  moveToGeneratedLocation: boolean,
): WorldGraphDoc | null {
  if (!state.graph || !state.currentLocationId) {
    return null;
  }

  const currentLocationId = state.currentLocationId;
  const currentNode = state.graph.nodes[currentLocationId];
  if (!currentNode || currentNode.connections[requestedDirection]) {
    return null;
  }

  const reverseDirection = OPPOSITE_DIRECTION[requestedDirection];
  const generatedNode: WorldGraphNode = {
    id: location.id,
    kind: "location",
    generated: true,
    connections: {
      [reverseDirection]: currentLocationId,
    },
  };

  return {
    ...state.graph,
    currentLocationId: moveToGeneratedLocation ? location.id : state.graph.currentLocationId,
    nodes: {
      ...state.graph.nodes,
      [currentLocationId]: {
        ...currentNode,
        connections: {
          ...currentNode.connections,
          [requestedDirection]: location.id,
        },
      },
      [location.id]: generatedNode,
    },
  };
}

async function persistGeneratedLocation(
  state: WorldState,
  requestedDirection: Direction,
  location: WorldEngineLocationDoc,
  moveToGeneratedLocation: boolean,
): Promise<{ ok: boolean; error?: string }> {
  const bookName = getSelectedWorldEngineBookName();
  if (!bookName) {
    return { ok: false, error: "No WorldEngine datasource is selected for this chat." };
  }

  const nextGraph = buildGeneratedGraph(state, location, requestedDirection, moveToGeneratedLocation);
  if (!nextGraph) {
    return { ok: false, error: "Could not build graph changes for the generated location." };
  }

  const savedLocation = await saveWorldEngineLocation(bookName, location);
  if (!savedLocation) {
    return { ok: false, error: `Failed to save generated location '${location.title}'.` };
  }

  const savedGraph = await saveWorldEngineGraph(bookName, nextGraph);
  if (!savedGraph) {
    return { ok: false, error: "Failed to save graph changes for the generated location." };
  }

  if (moveToGeneratedLocation && state.currentLocationId) {
    setCurrentWorldEngineLocationId(location.id, state.currentLocationId);
  }

  await reloadWorldEngineData();
  return { ok: true };
}

async function handleMoveDirection(direction: Direction): Promise<void> {
  if (!currentWorldState) {
    return;
  }

  if (!canMove(currentWorldState, direction)) {
    const settings = getWorldEngineSettings();
    if (!settings.enableAutogeneration || !canGenerateDirection(currentWorldState, direction)) {
      return;
    }

    if (isGenerationInFlight) {
      toastr.info("A generation request is already in progress.");
      return;
    }

    const chatState = getWorldEngineChatState();
    const snapshot = currentWorldState;

    isGenerationInFlight = true;
    try {
      toastr.info(`Generating '${direction}'...`);
      const result = await generateLocationProposal({
        worldState: snapshot,
        requestedDirection: direction,
        previousLocationId: chatState.previousLocationId,
      });

      if (!result.ok) {
        toastr.warning(result.error ?? "Generation did not return a usable result.");
        showGenerationPreview(result, direction, snapshot);
        return;
      }

      if (result.value?.decision !== "create" || !result.value.location) {
        toastr.info(`Generation returned 'none' for ${direction}.`);
        showGenerationPreview(result, direction, snapshot);
        return;
      }

      const persistResult = await persistGeneratedLocation(
        snapshot,
        direction,
        result.value.location,
        true,
      );

      if (!persistResult.ok) {
        toastr.warning(persistResult.error ?? "Failed to save generated location.");
        showGenerationPreview(result, direction, snapshot);
        return;
      }

      toastr.success(`Generated and saved '${result.value.location.title}' (${direction}).`);
      return;
    } finally {
      isGenerationInFlight = false;
    }
  }

  const previousLocationId = currentWorldState.currentLocationId;
  const nextState = move(currentWorldState, direction);
  currentWorldState = nextState;

  const currentLocation = nextState.currentLocationId
    ? nextState.locationsById[nextState.currentLocationId]
    : undefined;

  updatePanelViewModel({
    currentLocationTitle: currentLocation?.title,
    currentLocationDescription: currentLocation?.description,
    detailMessage: currentLocation
      ? undefined
      : "Moved, but no current location description is available.",
    availableDirections: getAvailableDirections(nextState),
    neighborNames: getNeighborNames(nextState),
  });

  if (nextState.currentLocationId) {
    setCurrentWorldEngineLocationId(nextState.currentLocationId, previousLocationId);
  }

  updateCurrentLocationContextPrompt(nextState);
  renderPanel();
}

function getContext(): SillyTavernContext {
  return SillyTavern.getContext();
}

function applyCurrentLocationContextPrompt(prompt: string, expectedChatId?: string): void {
  const currentChatId = getContext().getCurrentChatId?.() || undefined;
  if (expectedChatId !== currentChatId) {
    return;
  }

  if (
    lastAppliedContextPrompt.chatId === currentChatId &&
    lastAppliedContextPrompt.prompt === prompt
  ) {
    updatePanelViewModel({ contextInjectionActive: Boolean(prompt) });
    return;
  }

  getContext().setExtensionPrompt(
    CONTEXT_EXTENSION_PROMPT_KEY,
    prompt,
    EXTENSION_PROMPT_TYPE_IN_CHAT,
    0,
    false,
    EXTENSION_PROMPT_ROLE_SYSTEM,
  );
  lastAppliedContextPrompt = {
    chatId: currentChatId,
    prompt,
  };
  updatePanelViewModel({ contextInjectionActive: Boolean(prompt) });
}

function scheduleCurrentLocationContextPrompt(prompt: string): void {
  const expectedChatId = getContext().getCurrentChatId?.() || undefined;
  const promptToken = ++activeContextPromptToken;

  globalThis.setTimeout(() => {
    if (promptToken !== activeContextPromptToken) {
      return;
    }

    applyCurrentLocationContextPrompt(prompt, expectedChatId);
  }, 0);
}

function clearCurrentLocationContextPrompt(): void {
  if (!isSillyTavernReady) {
    activeContextPromptToken++;
    updatePanelViewModel({ contextInjectionActive: false });
    return;
  }
  scheduleCurrentLocationContextPrompt("");
}

function updateCurrentLocationContextPrompt(state: WorldState | null): void {
  if (!isSillyTavernReady) {
    updatePanelViewModel({ contextInjectionActive: false });
    return;
  }

  const settings = getWorldEngineSettings();
  if (!settings.enabled || !hasActiveChatContext() || !state?.currentLocationId) {
    clearCurrentLocationContextPrompt();
    return;
  }

  const chatState = getWorldEngineChatState();
  const prompt = buildContextInjectionPrompt(
    state,
    chatState.previousLocationId,
    settings.contextInjectionPromptTemplate,
  );

  scheduleCurrentLocationContextPrompt(prompt);
}

function scheduleReloadForChatContext(): void {
  if (!isSillyTavernReady) {
    return;
  }

  if (scheduledChatReloadHandle !== null) {
    globalThis.clearTimeout(scheduledChatReloadHandle);
  }

  scheduledChatReloadHandle = globalThis.setTimeout(() => {
    scheduledChatReloadHandle = null;

    if (getWorldEngineSettings().enabled) {
      void reloadWorldEngineData();
    } else {
      clearCurrentLocationContextPrompt();
    }
  }, CHAT_RELOAD_DEBOUNCE_MS);
}

async function getAvailableWorldEngineBookNames(): Promise<string[]> {
  try {
    const names = await getContext().getWorldInfoNames();
    return names
      .filter(isValidWorldEngineDatasourceName)
      .sort((left, right) => left.localeCompare(right));
  } catch {
    return [];
  }
}

function getOrCreateMountPoint(
  id: string,
  parentSelector: string,
): HTMLDivElement | null {
  const existingMount = document.querySelector<HTMLDivElement>(`#${id}`);
  if (existingMount) {
    return existingMount;
  }

  const parentElement = document.querySelector(parentSelector);
  if (!parentElement) {
    console.warn(`WorldEngine mount point '${parentSelector}' was not found.`);
    return null;
  }

  const container = document.createElement("div");
  container.id = id;
  parentElement.prepend(container);
  return container;
}

function getPopout(): HTMLDivElement | null {
  return document.querySelector<HTMLDivElement>(`#${POPOUT_ID}`);
}

function isPopoutOpen(): boolean {
  const popout = getPopout();
  return !!popout && popout.classList.contains("worldengine-popout--open");
}

function setPopoutVisible(visible: boolean): void {
  const popout = getPopout();
  if (!popout) {
    return;
  }

  popout.classList.toggle("worldengine-popout--open", visible);
}

function togglePopout(): void {
  if (!hasActiveChatContext()) {
    toastr.warning("Open a chat before using the WorldEngine viewer.");
    return;
  }
  setPopoutVisible(!isPopoutOpen());
}

function removeMenuEntry(): void {
  const existingEntry = document.querySelector<HTMLAnchorElement>(`#${MENU_ENTRY_ID}`);
  existingEntry?.remove();
}

function destroyPopout(): void {
  const popout = getPopout();
  if (!popout) {
    return;
  }

  try {
    jQuery(popout).draggable("destroy");
  } catch {
    // Ignore when draggable was not initialized or already gone.
  }

  popout.remove();
}

function attachDragBehavior(popout: HTMLDivElement): void {
  const $popout = jQuery(popout);
  try {
    $popout.draggable("destroy");
  } catch {
    // Ignore when the popout has not been made draggable yet.
  }

  $popout.draggable({
    handle: `#${POPOUT_HEADER_ID}`,
    containment: "window",
  });
}

function ensurePopout(): HTMLDivElement {
  const existingPopout = getPopout();
  if (existingPopout) {
    return existingPopout;
  }

  const popout = document.createElement("div");
  popout.id = POPOUT_ID;
  popout.className = "draggable worldengine-popout";

  const titleBar = document.createElement("div");
  titleBar.id = POPOUT_HEADER_ID;
  titleBar.className = "worldengine-popout__header";

  const handle = document.createElement("div");
  handle.className = "fa-solid fa-grip drag-grabber hoverglow worldengine-popout__handle";

  const title = document.createElement("div");
  title.textContent = "WorldEngine Map";
  title.className = "worldengine-popout__title";

  const closeButton = document.createElement("div");
  closeButton.id = POPOUT_CLOSE_ID;
  closeButton.className = "fa-solid fa-circle-xmark hoverglow worldengine-popout__close";
  closeButton.tabIndex = 0;
  closeButton.role = "button";
  closeButton.addEventListener("click", () => setPopoutVisible(false));
  closeButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setPopoutVisible(false);
    }
  });

  const content = document.createElement("div");
  content.id = POPOUT_CONTENT_ID;
  content.className = "worldengine-popout__content";

  titleBar.append(handle, title, closeButton);
  popout.append(titleBar, content);
  document.body.append(popout);

  attachDragBehavior(popout);

  return popout;
}

function ensureMenuEntry(): HTMLAnchorElement | null {
  const existingEntry = document.querySelector<HTMLAnchorElement>(`#${MENU_ENTRY_ID}`);
  if (existingEntry) {
    return existingEntry;
  }

  const parentElement = document.querySelector(MENU_INSERT_AFTER_SELECTOR);
  if (!parentElement) {
    console.warn(`WorldEngine launcher anchor '${MENU_INSERT_AFTER_SELECTOR}' was not found.`);
    return null;
  }

  const container = document.createElement("a");
  container.id = MENU_ENTRY_ID;
  container.href = "#";
  container.addEventListener("click", (event) => {
    event.preventDefault();
    togglePopout();
  });

  const icon = document.createElement("i");
  icon.className = "fa-lg fa-solid fa-map";
  const label = document.createElement("span");
  label.textContent = "Open WorldEngine Map";

  container.append(icon, document.createTextNode(" "), label);
  parentElement.insertAdjacentElement("afterend", container);
  return container;
}

function updatePanelViewModel(nextViewModel: Partial<WorldEnginePanelProps>): void {
  panelViewModel = {
    ...panelViewModel,
    ...nextViewModel,
  };
}

function showGenerationPreview(
  result: Awaited<ReturnType<typeof generateLocationProposal>>,
  requestedDirection: Direction,
  stateAtGeneration: WorldState,
): void {
  const context = getContext();

  const container = document.createElement("div");
  container.className = "worldengine-datasource-selector";

  const headline = document.createElement("p");
  headline.className = "worldengine-settings__helper";
  headline.textContent = `Manual generation preview for '${requestedDirection}'. This does not save any changes yet.`;

  const summary = document.createElement("p");
  summary.className = "worldengine-preview__summary";
  if (!result.ok) {
    summary.textContent = `Generation failed: ${result.error ?? "Unknown generation error."}`;
    summary.style.color = "var(--warning, #ff8f8f)";
  } else if (result.value?.decision === "none") {
    summary.textContent = `Decision: none — ${result.value.briefReason}`;
  } else {
    summary.textContent = `Decision: create — ${result.value?.briefReason ?? "No reason provided."}`;
  }

  const payload = document.createElement("textarea");
  payload.className = "worldengine-settings__textarea";
  payload.readOnly = true;
  payload.value = JSON.stringify(
    {
      ok: result.ok,
      requestedDirection,
      result: result.value ?? null,
      error: result.error,
      rawResponse: result.rawResponse,
    },
    null,
    2,
  );

  const details = document.createElement("div");
  details.className = "worldengine-preview";

  if (result.ok && result.value?.decision === "create" && result.value.location) {
    const detailTitle = document.createElement("p");
    detailTitle.className = "worldengine-preview__line";
    detailTitle.innerHTML = `<strong>Title:</strong> ${result.value.location.title}`;

    const detailDescription = document.createElement("p");
    detailDescription.className = "worldengine-preview__description";
    detailDescription.innerHTML = `<strong>Description:</strong> ${result.value.location.description}`;

    details.append(detailTitle, detailDescription);
  }

  const rawLabel = document.createElement("p");
  rawLabel.className = "worldengine-preview__raw-label";
  rawLabel.textContent = "Raw Output";

  const status = document.createElement("p");
  status.className = "worldengine-settings__helper";
  status.style.minHeight = "1.5rem";

  const canSaveProposal = Boolean(result.ok && result.value?.decision === "create" && result.value.location);
  if (canSaveProposal) {
    const actionRow = document.createElement("div");
    actionRow.className = "worldengine-preview__actions";

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "worldengine-button worldengine-preview__save-button";
    saveButton.textContent = "Save Generated Location";
    saveButton.addEventListener("click", async () => {
      if (!result.value?.location) {
        return;
      }

      saveButton.disabled = true;
      status.textContent = "Saving generated location...";

      const persistResult = await persistGeneratedLocation(
        stateAtGeneration,
        requestedDirection,
        result.value.location,
        false,
      );

      if (persistResult.ok) {
        status.textContent = `Saved '${result.value.location.title}'.`;
      } else {
        status.textContent = persistResult.error ?? "Failed to save generated location.";
        saveButton.disabled = false;
      }
    });
    actionRow.append(saveButton, status);
    container.append(headline, summary);
    if (details.childElementCount > 0) {
      container.append(details);
    }
    container.append(actionRow, rawLabel, payload);
  } else {
    container.append(headline, summary);
    if (details.childElementCount > 0) {
      container.append(details);
    }
    container.append(status, rawLabel, payload);
  }

  void context.callGenericPopup(
    container,
    context.POPUP_TYPE.DISPLAY,
    "WorldEngine Generation Preview",
    {
      wider: true,
      okButton: false,
      cancelButton: false,
    },
  );
}

async function handleManualGenerate(): Promise<void> {
  const settings = getWorldEngineSettings();
  if (settings.enableAutogeneration) {
    toastr.info("Autogeneration is enabled. Disable it in settings to use manual Generate testing.");
    return;
  }

  if (isGenerationInFlight) {
    toastr.info("A generation request is already in progress.");
    return;
  }

  if (!currentWorldState || !currentWorldState.currentLocationId) {
    toastr.warning("No current location is loaded for generation.");
    return;
  }

  const unknownDirections = getGeneratableDirections(currentWorldState);
  if (unknownDirections.length === 0) {
    toastr.info("No generatable directions are available from the current location.");
    return;
  }

  const requestedDirection = unknownDirections[0];
  const chatState = getWorldEngineChatState();

  const snapshot = currentWorldState;
  isGenerationInFlight = true;
  try {
    toastr.info(`Testing generation for '${requestedDirection}'...`);
    const result = await generateLocationProposal({
      worldState: snapshot,
      requestedDirection,
      previousLocationId: chatState.previousLocationId,
    });

    if (result.ok) {
      toastr.success(
        result.value?.decision === "create"
          ? `Generation proposed '${result.value.location?.title ?? "a new location"}' (${requestedDirection}).`
          : `Generation returned 'none' for ${requestedDirection}.`,
      );
    } else {
      toastr.warning(result.error ?? "Generation did not return a usable result.");
    }

    showGenerationPreview(result, requestedDirection, snapshot);
  } finally {
    isGenerationInFlight = false;
  }
}

function renderPanel(): void {
  const settings = getWorldEngineSettings();
  if (!panelRoot) {
    return;
  }

  panelRoot.render(
    React.createElement(WorldEnginePanel, {
      ...panelViewModel,
      enabled: settings.enabled,
      onMove: handleMoveDirection,
      onEditWorld: openWorldEngineEditor,
      showGenerateButton: !settings.enableAutogeneration,
      generatableDirections: settings.enableAutogeneration ? getGeneratableDirections(currentWorldState) : [],
      onGenerate: () => {
        void handleManualGenerate();
      },
    }),
  );
}

export function openWorldEngineEditor(): void {
  if (!getWorldEngineSettings().enabled) {
    toastr.warning("WorldEngine is disabled in extension settings.");
    return;
  }

  if (!hasActiveChatContext()) {
    toastr.warning("Open a chat before using the WorldEngine editor.");
    return;
  }

  if (!currentWorldState) {
    toastr.warning("No WorldEngine world loaded. Select a datasource first with /we-book.");
    return;
  }

  const bookName = getSelectedWorldEngineBookName();
  if (!bookName) {
    toastr.warning("No WorldEngine datasource is selected for this chat.");
    return;
  }

  const worldState = currentWorldState;
  const context = getContext();
  const container = document.createElement("div");
  container.id = "worldengine-editor-popup-root";

  const root = createRoot(container);
  root.render(
    React.createElement(WorldEngineEditorPopup, {
      locations: worldState.locationsById,
      graph: worldState.graph,
      currentLocationId: worldState.currentLocationId,
      onSaveLocation: async (doc: WorldEngineLocationDoc) => {
        const ok = await saveWorldEngineLocation(bookName, doc);
        if (ok) {
          await reloadWorldEngineData();
        }
        return ok;
      },
      onSaveGraph: async (graphDoc: WorldGraphDoc) => {
        const ok = await saveWorldEngineGraph(bookName, graphDoc);
        if (ok) {
          await reloadWorldEngineData();
        }
        return ok;
      },
      onDeleteLocation: async (locationId: string) => {
        const chatState = getWorldEngineChatState();
        const activeLocationId = resolveActiveLocationId(chatState, worldState.currentLocationId);
        const deletingActiveLocation = activeLocationId === locationId;
        const fallbackCurrentLocationId = deletingActiveLocation
          ? chatState.previousLocationId ?? null
          : undefined;
        const nextCurrentLocationId = await deleteWorldEngineLocation(
          bookName,
          locationId,
          fallbackCurrentLocationId,
        );
        if (nextCurrentLocationId) {
          if (deletingActiveLocation) {
            setCurrentWorldEngineLocationId(nextCurrentLocationId, null);
          }
          await reloadWorldEngineData();
        }
        return nextCurrentLocationId;
      },
    }),
  );

  void context.callGenericPopup(
    container,
    context.POPUP_TYPE.DISPLAY,
    "WorldEngine Editor",
    {
      wider: true,
      okButton: false,
      cancelButton: false,
    },
  ).finally(() => {
    root.unmount();
  });
}

async function applyLoadedDatasourceState(): Promise<void> {
  const loadToken = ++activeLoadToken;
  const selectedBookName = getSelectedWorldEngineBookName();

  if (!selectedBookName) {
    currentWorldState = null;
    clearCurrentLocationContextPrompt();
    updatePanelViewModel({
      runtimeStatus: "no-datasource",
      contextInjectionActive: false,
      selectedDatasourceName: undefined,
      currentLocationTitle: undefined,
      currentLocationDescription: undefined,
      detailMessage: "No datasource selected for this chat yet.",
      warnings: [],
      availableDirections: [],
      neighborNames: {},
    });
    renderPanel();
    return;
  }

  currentWorldState = null;
  updatePanelViewModel({
    runtimeStatus: "loading",
    contextInjectionActive: false,
    selectedDatasourceName: selectedBookName,
    currentLocationTitle: undefined,
    currentLocationDescription: undefined,
    detailMessage: undefined,
    warnings: [],
    availableDirections: [],
    neighborNames: {},
  });
  renderPanel();

  const datasourceResult = await loadSelectedWorldEngineDatasource();
  if (loadToken !== activeLoadToken) {
    return;
  }

  if (!datasourceResult.loadResult) {
    currentWorldState = null;
    clearCurrentLocationContextPrompt();
    updatePanelViewModel({
      runtimeStatus: datasourceResult.selectedBookName
        ? "invalid-datasource"
        : "no-datasource",
      contextInjectionActive: false,
      selectedDatasourceName: datasourceResult.selectedBookName ?? undefined,
      currentLocationTitle: undefined,
      currentLocationDescription: undefined,
      detailMessage: datasourceResult.invalidReason,
      warnings: [],
      availableDirections: [],
      neighborNames: {},
    });
    renderPanel();
    return;
  }

  const worldState = datasourceResult.loadResult.worldState;
  currentWorldState = worldState;
  updateCurrentLocationContextPrompt(worldState);
  const currentLocation = worldState.currentLocationId
    ? worldState.locationsById[worldState.currentLocationId]
    : undefined;

  updatePanelViewModel({
    runtimeStatus: "ready",
    selectedDatasourceName: datasourceResult.selectedBookName ?? undefined,
    currentLocationTitle: currentLocation?.title,
    currentLocationDescription: currentLocation?.description,
    detailMessage: currentLocation
      ? undefined
      : "World data loaded, but no current location could be resolved yet.",
    warnings: worldState.warnings.map((warning) => warning.message),
    availableDirections: getAvailableDirections(worldState),
    neighborNames: getNeighborNames(worldState),
  });
  renderPanel();
}

function syncWorldEngineRuntime(): void {
  const settings = getWorldEngineSettings();

  if (!settings.enabled) {
    currentWorldState = null;
    clearCurrentLocationContextPrompt();
    removeMenuEntry();
    setPopoutVisible(false);
    panelRoot?.unmount();
    panelRoot = null;
    destroyPopout();
    updatePanelViewModel({
      runtimeStatus: "disabled",
      contextInjectionActive: false,
      selectedDatasourceName: undefined,
      currentLocationTitle: undefined,
      currentLocationDescription: undefined,
      detailMessage: undefined,
      warnings: [],
      availableDirections: [],
      neighborNames: {},
    });
    return;
  }

  ensureMenuEntry();
  const popout = ensurePopout();
  const mountPoint = popout.querySelector<HTMLDivElement>(`#${POPOUT_CONTENT_ID}`);
  if (!mountPoint) {
    return;
  }

  if (!panelRoot) {
    panelRoot = createRoot(mountPoint);
  }

  renderPanel();
}

export async function reloadWorldEngineData(): Promise<void> {
  if (!isSillyTavernReady || !getWorldEngineSettings().enabled) {
    return;
  }

  syncWorldEngineRuntime();
  await applyLoadedDatasourceState();
}

export function openWorldEngineDatasourceSelector(): void {
  const context = getContext();

  if (!getWorldEngineSettings().enabled) {
    toastr.warning(
      "WorldEngine is disabled in extension settings.",
    );
    return;
  }

  if (!hasActiveChatContext()) {
    toastr.warning(
      "No active chat context. Open a chat to select a datasource for it.",
    );
    return;
  }

  const container = document.createElement("div");
  container.className = "worldengine-datasource-selector";

  const hint = document.createElement("p");
  hint.textContent =
    "Choose a World Info book ending with '-WorldEngine' for this chat.";
  hint.className = "worldengine-settings__helper";

  const select = document.createElement("select");
  select.className = "worldengine-editor__input";
  select.disabled = true;

  const status = document.createElement("div");
  status.className = "worldengine-editor__status";
  status.style.minHeight = "1.5rem";

  const saveButton = document.createElement("button");
  saveButton.className = "menu_button worldengine-button";
  saveButton.textContent = "Save datasource";
  saveButton.disabled = true;

  const setStatus = (message: string, isError = false) => {
    status.textContent = message;
    status.style.color = isError
      ? "var(--warning, #ff8f8f)"
      : "inherit";
  };

  const currentBookName = getSelectedWorldEngineBookName();
  const populateDatasourceOptions = async () => {
    setStatus("Loading World Info books...");

    const bookNames = await getAvailableWorldEngineBookNames();
    select.replaceChildren();

    if (bookNames.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "No valid WorldEngine books found";
      select.append(option);
      select.disabled = true;
      saveButton.disabled = true;
      setStatus("No World Info books ending with '-WorldEngine' were found.", true);
      return;
    }

    for (const bookName of bookNames) {
      const option = document.createElement("option");
      option.value = bookName;
      option.textContent = bookName;
      option.selected = bookName === currentBookName;
      select.append(option);
    }

    if (!currentBookName || !bookNames.includes(currentBookName)) {
      select.value = bookNames[0];
    }

    select.disabled = false;
    saveButton.disabled = false;
    setStatus(currentBookName && bookNames.includes(currentBookName)
      ? `Current datasource: ${currentBookName}`
      : "Select a datasource to use for this chat.");
  };

  saveButton.addEventListener("click", async () => {
    const bookName = select.value.trim();

    if (!bookName) {
      setStatus("Choose a WorldEngine datasource first.", true);
      return;
    }

    setStatus("Validating datasource...");
    const loadedBook = await loadWorldInfoBookByName(bookName);
    if (!loadedBook) {
      setStatus(
        `Could not load '${bookName}'. Check the exact name and try again.`,
        true,
      );
      return;
    }

    setSelectedWorldEngineBookName(bookName);
    await reloadWorldEngineData();
    setStatus(`Datasource '${bookName}' saved.`);
  });

  container.append(hint, select, saveButton, status);
  void populateDatasourceOptions();

  void context.callGenericPopup(
    container,
    context.POPUP_TYPE.DISPLAY,
    "WorldEngine Datasource Selector",
    {
      wider: true,
      okButton: false,
      cancelButton: false,
    },
  );
}

export function setupWorldEnginePanel(): void {
  initializeWorldEngineSettings();

  if (!panelSettingsUnsubscribe) {
    panelSettingsUnsubscribe = subscribeWorldEngineSettings(() => {
      if (!isSillyTavernReady) {
        return;
      }

      syncWorldEngineRuntime();
      if (getWorldEngineSettings().enabled) {
        void applyLoadedDatasourceState();
      }
    });
  }

  if (!chatEventBindingsInitialized) {
    const context = getContext();
    const eventSource = context.eventSource as {
      on?: (eventName: string, handler: (...args: unknown[]) => void) => void;
    } | undefined;
    const eventTypes = (context.eventTypes ?? context.event_types) as
      | Record<string, string>
      | undefined;

    if (eventSource?.on && eventTypes?.CHAT_CHANGED) {
      eventSource.on(eventTypes.CHAT_CHANGED, scheduleReloadForChatContext);
    }

    if (eventSource?.on && eventTypes?.CHAT_LOADED) {
      eventSource.on(eventTypes.CHAT_LOADED, scheduleReloadForChatContext);
    }

    if (eventSource?.on && eventTypes?.APP_READY) {
      eventSource.on(eventTypes.APP_READY, () => {
        if (isSillyTavernReady) {
          return;
        }

        isSillyTavernReady = true;
        syncWorldEngineRuntime();
        if (getWorldEngineSettings().enabled) {
          void applyLoadedDatasourceState();
        } else {
          clearCurrentLocationContextPrompt();
        }
      });
    }

    chatEventBindingsInitialized = true;
  }
}

export function setupWorldEngineSettings(): void {
  initializeWorldEngineSettings();

  const mountPoint = getOrCreateMountPoint(SETTINGS_ID, SETTINGS_MOUNT_SELECTOR);
  if (!mountPoint) {
    return;
  }

  if (!settingsRoot) {
    settingsRoot = createRoot(mountPoint);
  }

  settingsRoot.render(React.createElement(WorldEngineSettingsPanel));
}
