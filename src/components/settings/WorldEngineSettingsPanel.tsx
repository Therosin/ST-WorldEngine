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
                    Disables the mounted runtime viewer without removing stored configuration.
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
                    Planned default behavior. Turn this off to show a manual Generate button in the runtime panel for early testing.
                  </span>
                </label>

                <label htmlFor="worldengine-generation-prompt">
                  <strong>Generation Prompt Template</strong>
                  <span className="worldengine-settings__helper">
                    Template used by quiet prompt generation. Supports variables such as {"{{INPUT_JSON}}"}, {"{{world_context}}"}, and {"{{requested_direction}}"}.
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
                    Prompt prefix injected ahead of the generation template. Supports the same variable replacement tokens.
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
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }
}

export default WorldEngineSettingsPanel;
