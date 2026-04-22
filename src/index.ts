import React from "react";
import { createRoot, type Root } from "react-dom/client";
import WorldEnginePanel from "./components/runtime/WorldEnginePanel.tsx";
import WorldEngineSettingsPanel from "./components/settings/WorldEngineSettingsPanel.tsx";
import {
  getWorldEngineSettings,
  initializeWorldEngineSettings,
  subscribeWorldEngineSettings,
} from "./lib/sillytavern/worldEngineSettings.ts";

const MENU_ENTRY_ID = "option_worldengine_viewer";
const MENU_INSERT_AFTER_SELECTOR = "#option_select_chat";
const POPOUT_ID = "worldenginePopout";
const POPOUT_CONTENT_ID = "worldenginePopoutContent";
const POPOUT_HEADER_ID = "worldenginePopoutHeader";
const POPOUT_CLOSE_ID = "worldenginePopoutClose";
const SETTINGS_ID = "worldengine-settings-root";
const SETTINGS_MOUNT_SELECTOR = "#extensions_settings";

let panelRoot: Root | null = null;
let settingsRoot: Root | null = null;
let panelSettingsUnsubscribe: (() => void) | null = null;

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
  return !!popout && popout.style.display !== "none";
}

function setPopoutVisible(visible: boolean): void {
  const popout = getPopout();
  if (!popout) {
    return;
  }

  popout.style.display = visible ? "flex" : "none";
}

function togglePopout(): void {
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
  popout.className = "draggable";
  Object.assign(popout.style, {
    display: "none",
    position: "absolute",
    top: "5.5rem",
    left: "5.5rem",
    width: "20rem",
    minWidth: "18rem",
    height: "24rem",
    maxWidth: "calc(100vw - 2rem)",
    maxHeight: "calc(100vh - 7rem)",
    overflow: "hidden",
    borderRadius: "0.75rem",
    border: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.12))",
    background: "var(--SmartThemeBlurTintColor, rgba(24, 28, 34, 0.97))",
    boxShadow: "0 10px 26px rgba(0, 0, 0, 0.34)",
    zIndex: "3500",
    flex: "0 0 auto",
    alignItems: "stretch",
    flexDirection: "column",
  } satisfies Partial<CSSStyleDeclaration>);

  const titleBar = document.createElement("div");
  titleBar.id = POPOUT_HEADER_ID;
  titleBar.className = "worldengine-popout__header";
  Object.assign(titleBar.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    padding: "0.55rem 0.7rem",
    borderBottom: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.1))",
    cursor: "move",
  } satisfies Partial<CSSStyleDeclaration>);

  const handle = document.createElement("div");
  handle.className = "fa-solid fa-grip drag-grabber hoverglow";
  Object.assign(handle.style, {
    cursor: "grab",
    fontSize: "0.95rem",
    flex: "0 0 auto",
  } satisfies Partial<CSSStyleDeclaration>);

  const title = document.createElement("div");
  title.textContent = "WorldEngine Map";
  Object.assign(title.style, {
    fontWeight: "700",
    flex: "1 1 auto",
    textAlign: "left",
  } satisfies Partial<CSSStyleDeclaration>);

  const closeButton = document.createElement("div");
  closeButton.id = POPOUT_CLOSE_ID;
  closeButton.className = "fa-solid fa-circle-xmark hoverglow";
  closeButton.tabIndex = 0;
  closeButton.role = "button";
  Object.assign(closeButton.style, {
    cursor: "pointer",
    fontSize: "1rem",
    flex: "0 0 auto",
  } satisfies Partial<CSSStyleDeclaration>);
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
  Object.assign(content.style, {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 auto",
    minHeight: "0",
    padding: "0.7rem",
    overflowY: "auto",
  } satisfies Partial<CSSStyleDeclaration>);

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

function renderPanel(): void {
  const settings = getWorldEngineSettings();
  if (!panelRoot) {
    return;
  }

  panelRoot.render(
    React.createElement(WorldEnginePanel, {
      enabled: settings.enabled,
      runtimeStatus: settings.enabled ? "ready" : "disabled",
    }),
  );
}

function syncWorldEngineRuntime(): void {
  const settings = getWorldEngineSettings();

  if (!settings.enabled) {
    removeMenuEntry();
    setPopoutVisible(false);
    panelRoot?.unmount();
    panelRoot = null;
    destroyPopout();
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

export function setupWorldEnginePanel(): void {
  initializeWorldEngineSettings();
  if (!panelSettingsUnsubscribe) {
    panelSettingsUnsubscribe = subscribeWorldEngineSettings(() => {
      syncWorldEngineRuntime();
    });
  }

  syncWorldEngineRuntime();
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
