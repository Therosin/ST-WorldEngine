export const WORLDENGINE_SETTINGS_KEY = "worldEngine";

export interface WorldEngineSettings {
  enabled: boolean;
  generationPromptTemplate: string;
  contextInjectionPromptTemplate: string;
}

type WorldEngineSettingsListener = (settings: WorldEngineSettings) => void;

const DEFAULT_SETTINGS: WorldEngineSettings = {
  enabled: true,
  generationPromptTemplate:
    "Generate the next location using the current location, nearby graph context, and established world details. Return only structured location data.",
  contextInjectionPromptTemplate:
    "Current location and nearby world state:\n{{world_context}}",
};

const listeners = new Set<WorldEngineSettingsListener>();

function getContext() {
  return SillyTavern.getContext();
}

function cloneSettings(settings: WorldEngineSettings): WorldEngineSettings {
  return {
    ...settings,
  };
}

function getMutableSettings(): WorldEngineSettings {
  const { extensionSettings } = getContext();
  const existingSettings = extensionSettings[WORLDENGINE_SETTINGS_KEY] as
    | Partial<WorldEngineSettings>
    | undefined;

  if (!existingSettings) {
    extensionSettings[WORLDENGINE_SETTINGS_KEY] = cloneSettings(DEFAULT_SETTINGS);
    return extensionSettings[WORLDENGINE_SETTINGS_KEY] as WorldEngineSettings;
  }

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    const typedKey = key as keyof WorldEngineSettings;
    if (existingSettings[typedKey] === undefined) {
      existingSettings[typedKey] = value;
    }
  }

  return extensionSettings[WORLDENGINE_SETTINGS_KEY] as WorldEngineSettings;
}

function emitSettingsChanged(): void {
  const nextSettings = getWorldEngineSettings();
  for (const listener of listeners) {
    listener(nextSettings);
  }
}

export function initializeWorldEngineSettings(): WorldEngineSettings {
  return getWorldEngineSettings();
}

export function getWorldEngineSettings(): WorldEngineSettings {
  return cloneSettings(getMutableSettings());
}

export function subscribeWorldEngineSettings(
  listener: WorldEngineSettingsListener,
): () => void {
  listeners.add(listener);
  listener(getWorldEngineSettings());

  return () => {
    listeners.delete(listener);
  };
}

export function setWorldEngineSetting<K extends keyof WorldEngineSettings>(
  key: K,
  value: WorldEngineSettings[K],
): void {
  const settings = getMutableSettings();
  settings[key] = value;
  getContext().saveSettingsDebounced();
  emitSettingsChanged();
}

export function getDefaultWorldEngineSettings(): WorldEngineSettings {
  return cloneSettings(DEFAULT_SETTINGS);
}
