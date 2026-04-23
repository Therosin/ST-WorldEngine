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

                <label htmlFor="worldengine-generation-prompt">
                  <strong>Generation Prompt Template</strong>
                  <span className="worldengine-settings__helper">
                    Future location-generation prompt text. Keep it editable so different models can be tuned later.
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
                    Future structured prompt prefix for current-location awareness and nearby world context.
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
