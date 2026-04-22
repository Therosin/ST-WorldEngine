import React from "react";
import { createRoot } from "react-dom/client";
import WorldEnginePanel from "./components/runtime/WorldEnginePanel.tsx";

const PANEL_ID = "worldengine-root";
const PANEL_MOUNT_SELECTOR = "#right-nav-panel";

function getOrCreateMountPoint(): HTMLDivElement | null {
  const existingMount = document.querySelector<HTMLDivElement>(`#${PANEL_ID}`);
  if (existingMount) {
    return existingMount;
  }

  const parentElement = document.querySelector(PANEL_MOUNT_SELECTOR);
  if (!parentElement) {
    console.warn(`WorldEngine mount point '${PANEL_MOUNT_SELECTOR}' was not found.`);
    return null;
  }

  const container = document.createElement("div");
  container.id = PANEL_ID;
  parentElement.prepend(container);
  return container;
}

jQuery(() => {
  const mountPoint = getOrCreateMountPoint();
  if (!mountPoint) {
    return;
  }

  const root = createRoot(mountPoint);
  root.render(React.createElement(WorldEnginePanel));
});
