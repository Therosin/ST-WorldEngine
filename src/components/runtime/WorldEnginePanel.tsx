import React from "react";
import type { Direction } from "../../interfaces/WorldEngine.ts";

export interface WorldEnginePanelProps {
  enabled: boolean;
  runtimeStatus:
    | "ready"
    | "disabled"
    | "no-datasource"
    | "invalid-datasource"
    | "loading";
  selectedDatasourceName?: string;
  currentLocationTitle?: string;
  currentLocationDescription?: string;
  detailMessage?: string;
  warnings?: string[];
  availableDirections?: Direction[];
  generatableDirections?: Direction[];
  contextInjectionActive?: boolean;
  neighborNames?: Partial<Record<Direction, string>>;
  onMove?: (direction: Direction) => void;
  onEditWorld?: () => void;
  showGenerateButton?: boolean;
  onGenerate?: () => void;
}

const DIRECTIONS: Direction[] = ["north", "east", "south", "west"];

const DIRECTION_GRID_AREAS: Record<Direction, string> = {
  north: "1 / 2 / 2",
  west: "2 / 1 / 2",
  east: "2 / 3 / 3",
  south: "3 / 2 / 4",
};

const DIRECTION_LABELS: Record<Direction, string> = {
  north: "N",
  south: "S",
  east: "E",
  west: "W",
};

const DIRECTION_NAME_LABELS: Record<Direction, string> = {
  north: "North",
  south: "South",
  east: "East",
  west: "West",
};

const WorldEnginePanel: React.FC<WorldEnginePanelProps> = ({
  enabled,
  runtimeStatus,
  selectedDatasourceName,
  currentLocationTitle,
  currentLocationDescription,
  detailMessage,
  warnings,
  availableDirections = [],
  generatableDirections = [],
  contextInjectionActive = false,
  neighborNames = {},
  onMove,
  onEditWorld,
  showGenerateButton = false,
  onGenerate,
}) => {
  const statusLabel = ({
    disabled: "Disabled",
    ready: "Ready",
    "no-datasource": "No datasource",
    "invalid-datasource": "Invalid datasource",
    loading: "Loading",
  } as const)[runtimeStatus];

  const canGo = (direction: Direction) => availableDirections.includes(direction);
  const canGenerate = (direction: Direction) => generatableDirections.includes(direction);

  const renderDirectionButton = (direction: Direction) => {
    const neighbor = neighborNames[direction];
    const isEnabled = canGo(direction) || canGenerate(direction);
    const title = neighbor
      ? `${direction}: ${neighbor}`
      : canGenerate(direction)
      ? `Generate and move ${direction}`
      : direction;

    return (
      <button
        key={direction}
        type="button"
        className={[
          "worldengine-panel__direction-button",
          !isEnabled ? "worldengine-panel__direction-button--disabled" : "",
        ].filter(Boolean).join(" ")}
        style={{ gridArea: DIRECTION_GRID_AREAS[direction] }}
        disabled={!isEnabled}
        onClick={() => onMove?.(direction)}
        title={title}
      >
        <span className="worldengine-panel__direction-letter">
          {DIRECTION_LABELS[direction]}
        </span>
      </button>
    );
  };

  return (
    <section id="worldengine-panel" className="worldengine-panel">
      <div className="worldengine-panel__body">
        {!enabled || runtimeStatus === "disabled"
          ? (
            <p className="worldengine-panel__muted">
              Enable WorldEngine in extension settings to show the runtime viewer.
            </p>
          )
          : runtimeStatus === "no-datasource"
          ? (
            <>
              <p className="worldengine-panel__muted">
                No datasource is selected for this chat yet.
              </p>
              <p className="worldengine-panel__muted">
                Run <strong>/we-book</strong> to choose an exact World Info book name ending with{" "}
                <strong>-WorldEngine</strong>.
              </p>
            </>
          )
          : runtimeStatus === "invalid-datasource"
          ? (
            <>
              <p className="worldengine-panel__muted">
                Selected datasource: <strong>{selectedDatasourceName ?? "Unknown"}</strong>
              </p>
              <p className="worldengine-panel__muted">
                {detailMessage ??
                  "The selected datasource could not be loaded. Run /we-book to choose a valid WorldEngine book."}
              </p>
            </>
          )
          : runtimeStatus === "loading"
          ? (
            <p className="worldengine-panel__muted">
              Loading datasource
              {selectedDatasourceName ? ` '${selectedDatasourceName}'` : ""}...
            </p>
          )
          : (
            <>
              <p className="worldengine-panel__title">
                <strong>{currentLocationTitle ?? "Unknown Location"}</strong>
              </p>
              <p className="worldengine-panel__description">
                {currentLocationDescription ?? detailMessage ?? "No description available."}
              </p>
              <div className="worldengine-panel__direction-pad">
                {DIRECTIONS.map(renderDirectionButton)}
                <div className="worldengine-panel__center">◆</div>
              </div>
              {Object.keys(neighborNames).length > 0 && (
                <div className="worldengine-panel__neighbors">
                  <p className="worldengine-panel__neighbors-title">Nearby:</p>
                  <div className="worldengine-panel__neighbors-list">
                    {DIRECTIONS
                      .filter((direction) => Boolean(neighborNames[direction]))
                      .map((direction) => (
                        <p key={direction} className="worldengine-panel__neighbor">
                          <strong>{DIRECTION_NAME_LABELS[direction]}:</strong> {neighborNames[direction]}
                        </p>
                      ))}
                  </div>
                </div>
              )}
              <hr className="worldengine-panel__separator" />
              {(showGenerateButton || onEditWorld) && (
                <div className="worldengine-panel__actions">
                  {showGenerateButton && onGenerate && (
                    <button
                      type="button"
                      className="worldengine-button worldengine-panel__generate-button"
                      onClick={onGenerate}
                    >
                      ✨ Generate
                    </button>
                  )}
                  {onEditWorld && (
                    <button
                      type="button"
                      className="worldengine-button worldengine-panel__edit-button"
                      onClick={onEditWorld}
                    >
                      ✎ Edit World
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        {warnings && warnings.length > 0 && (
          <div className="worldengine-panel__warnings">
            <p className="worldengine-panel__warnings-title">Warnings ({warnings.length}):</p>
            {warnings.map((warning, index) => (
              <p key={index} className="worldengine-panel__warning">• {warning}</p>
            ))}
          </div>
        )}
        <div className="worldengine-panel__status">
          <p className="worldengine-panel__muted">
            Status: <strong>{statusLabel}</strong>
            {runtimeStatus === "ready" && contextInjectionActive ? " • injecting" : ""}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorldEnginePanel;
