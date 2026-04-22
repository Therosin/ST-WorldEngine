import {
  setupWorldEnginePanel,
  setupWorldEngineSettings,
} from "./dist/extension.js";

jQuery(() => {
  try {
    setupWorldEngineSettings();
    setupWorldEnginePanel();
    console.log("WorldEngine: shell loaded");
  } catch (error) {
    console.error("WorldEngine: failed to initialize shell", error);
  }
});
