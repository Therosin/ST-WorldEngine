import React from "react";
import {
  getWorldEngineSettings,
  setWorldEngineSetting,
  subscribeWorldEngineSettings,
  type WorldEngineSettings,
} from "../../lib/sillytavern/worldEngineSettings.ts";

interface WorldEngineSettingsPanelState {
  isOpen: boolean;
  settings: WorldEngineSettings;
}

const READABLE_PLACEHOLDERS = [
  "{{world_context}}",
  "{{current_location}}",
  "{{previous_location}}",
  "{{neighbors}}",
  "{{requested_direction}}",
  "{{arrival_direction}}",
  "{{space_kind}}",
  "{{previous_space_kind}}",
  "{{invalid_directions}}",
  "{{warnings}}",
];

const JSON_PLACEHOLDERS = [
  "{{INPUT_JSON}}",
  "{{input_json}}",
  "{{current_location_json}}",
  "{{previous_location_json}}",
  "{{neighbors_json}}",
  "{{output_schema_json}}",
];

class WorldEngineSettingsPanel extends React.Component<
  Record<string, never>,
  WorldEngineSettingsPanelState
> {
  private unsubscribe: (() => void) | null = null;

  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      isOpen: false,
      settings: getWorldEngineSettings(),
    };
  }

  componentDidMount(): void {
    this.unsubscribe = subscribeWorldEngineSettings((settings) => {
      this.setState({ settings });
    });
  }

  componentWillUnmount(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
  }

  render(): React.ReactNode {
    const { isOpen, settings } = this.state;

    return (
      <section className="worldengine-settings">
        <div className="inline-drawer">
          <div
            className="inline-drawer-toggle inline-drawer-header"
            onClick={() => this.setState((value) => ({ isOpen: !value.isOpen }))}
          >
            <strong>WorldEngine</strong>
            <div
              className={`inline-drawer-icon fa-solid fa-circle-chevron-${
                isOpen ? "up" : "down"
              } down`}
            />
          </div>
          {isOpen && (
            <div className="inline-drawer-content">
              <div className="worldengine-settings__content">
                <label htmlFor="worldengine-enabled">
                  <input
                    id="worldengine-enabled"
                    type="checkbox"
                    checked={settings.enabled}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setWorldEngineSetting("enabled", event.target.checked)}
                  />
                  {" "}
                  Enable WorldEngine
                  <span className="worldengine-settings__helper">
                    Disables WorldEngine features.
                  </span>
                </label>

                <label htmlFor="worldengine-enable-autogeneration">
                  <input
                    id="worldengine-enable-autogeneration"
                    type="checkbox"
                    checked={settings.enableAutogeneration}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      setWorldEngineSetting("enableAutogeneration", event.target.checked)}
                  />
                  {" "}
                  Enable Autogeneration
                  <span className="worldengine-settings__helper">
                    Turn this on to allow WorldEngine to automatically generate new locations when moving in a direction that doesn't have a neighboring location.
                    Note: this should only be enabled if your chosen model and prompt templates reliably generate valid locations, generated locations may not be sane or well connected. Use with caution and test your prompts and model outputs to ensure good results.
                  </span>
                </label>

                <label htmlFor="worldengine-generation-prompt">
                  <strong>Generation Prompt Template</strong>
                  <span className="worldengine-settings__helper">
                    Prompt template used for location generation.
                  </span>
                </label>
                <textarea
                  id="worldengine-generation-prompt"
                  className="worldengine-settings__textarea"
                  value={settings.generationPromptTemplate}
                  onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setWorldEngineSetting("generationPromptTemplate", event.target.value)}
                />

                <label htmlFor="worldengine-context-prompt">
                  <strong>Context Injection Prompt Template</strong>
                  <span className="worldengine-settings__helper">
                    Current-location context prompt injected into active chat.
                  </span>
                </label>
                <textarea
                  id="worldengine-context-prompt"
                  className="worldengine-settings__textarea"
                  value={settings.contextInjectionPromptTemplate}
                  onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setWorldEngineSetting(
                      "contextInjectionPromptTemplate",
                      event.target.value,
                    )}
                />

                <details className="worldengine-settings__placeholders">
                  <summary className="worldengine-settings__placeholders-summary">
                    Available Placeholders
                  </summary>
                  <div className="worldengine-settings__placeholders-content">
                    <p className="worldengine-settings__helper">
                      Readable placeholders:
                    </p>
                    <p className="worldengine-settings__helper">
                      {READABLE_PLACEHOLDERS.join(", ")}
                    </p>
                    <p className="worldengine-settings__helper">
                      JSON placeholders:
                    </p>
                    <p className="worldengine-settings__helper">
                      {JSON_PLACEHOLDERS.join(", ")}
                    </p>
                  </div>
                </details>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }
}

export default WorldEngineSettingsPanel;
