import React from "react";

export interface WorldEnginePanelProps {
  enabled: boolean;
  runtimeStatus: "ready" | "disabled";
  currentLocationTitle?: string;
  currentLocationDescription?: string;
}

const mutedTextStyle: React.CSSProperties = {
  opacity: 0.8,
  margin: 0,
};

const statusBarStyle: React.CSSProperties = {
  marginTop: "auto",
  paddingTop: "0.6rem",
  borderTop: "1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.1))",
  fontSize: "0.95em",
};

const panelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  minHeight: "100%",
};

const bodyStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
  flex: "1 1 auto",
  minHeight: "100%",
};

const WorldEnginePanel: React.FC<WorldEnginePanelProps> = ({
  enabled,
  runtimeStatus,
  currentLocationTitle,
  currentLocationDescription,
}) => {
  const statusLabel = runtimeStatus === "disabled" ? "Disabled" : "Ready";

  return (
    <section id="worldengine-panel" className="worldengine-panel" style={panelStyle}>
      <div className="worldengine-panel__body" style={bodyStyle}>
        <p style={mutedTextStyle}>
          Core systems are loaded and ready for later SillyTavern world wiring.
        </p>
        {enabled
          ? (
            <>
              <p style={mutedTextStyle}>
                Current location: <strong>{currentLocationTitle ?? "Not loaded yet"}</strong>
              </p>
              <p style={mutedTextStyle}>
                {currentLocationDescription ??
                  "World loading is not connected to SillyTavern data yet, so the viewer is currently acting as a mounted shell."}
              </p>
            </>
          )
          : (
            <p style={mutedTextStyle}>
              Enable WorldEngine in extension settings to show the runtime viewer.
            </p>
          )}
        <div className="worldengine-panel__status" style={statusBarStyle}>
          <p style={mutedTextStyle}>
            Viewer status: <strong>{statusLabel}</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorldEnginePanel;
