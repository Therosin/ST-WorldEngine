import React, { useCallback, useEffect, useMemo, useState } from "react";
import type {
  Direction,
  WorldEngineLocationDoc,
  WorldGraphDoc,
  WorldSpaceKind,
  WorldSlug,
} from "../../interfaces/WorldEngine.ts";
import { WORLD_SPACE_KINDS } from "../../interfaces/WorldEngine.ts";
import {
  buildUniqueLocationId,
  slugifyLocationId,
} from "../../lib/worldengine/locationIds.ts";
import { pruneWorldGraphForDeletedLocation } from "../../lib/worldengine/graphService.ts";

export interface WorldEngineEditorPopupProps {
  locations: Record<WorldSlug, WorldEngineLocationDoc>;
  graph: WorldGraphDoc | null;
  currentLocationId?: WorldSlug | null;
  onSaveLocation: (doc: WorldEngineLocationDoc) => Promise<boolean>;
  onSaveGraph: (graph: WorldGraphDoc) => Promise<boolean>;
  onDeleteLocation: (locationId: WorldSlug) => Promise<WorldSlug | null>;
  onClose?: () => void;
}

const ALL_DIRECTIONS: Direction[] = ["north", "east", "south", "west"];
const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  north: "south",
  east: "west",
  south: "north",
  west: "east",
};

function makeEmptyLocation(id: WorldSlug): WorldEngineLocationDoc {
  return {
    kind: "location",
    id,
    title: "",
    description: "",
  };
}

function parseStringArray(value: string): string[] | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.split(",").map((item) => item.trim()).filter(Boolean);
}

function stringifyStringArray(values: string[] | undefined): string {
  return values?.join(", ") ?? "";
}

function createEmptyInvalidDirectionMap(): Record<Direction, boolean> {
  return {
    north: false,
    east: false,
    south: false,
    west: false,
  };
}

function getInvalidDirectionMap(values: Direction[] | undefined): Record<Direction, boolean> {
  const result = createEmptyInvalidDirectionMap();
  for (const direction of values ?? []) {
    result[direction] = true;
  }
  return result;
}

function getInvalidDirectionsFromMap(values: Record<Direction, boolean>): Direction[] | undefined {
  const selected = ALL_DIRECTIONS.filter((direction) => values[direction]);
  return selected.length > 0 ? selected : undefined;
}

function withOptionalStringArray(
  location: WorldEngineLocationDoc,
  key: "tags" | "atmosphere" | "notableFeatures",
  value: string[] | undefined,
): WorldEngineLocationDoc {
  if (value === undefined) {
    const nextLocation = { ...location };
    delete nextLocation[key];
    return nextLocation;
  }

  return {
    ...location,
    [key]: value,
  };
}

function withOptionalDirectionArray(
  location: WorldEngineLocationDoc,
  value: Direction[] | undefined,
): WorldEngineLocationDoc {
  if (value === undefined) {
    const nextLocation = { ...location };
    delete nextLocation.invalidDirections;
    return nextLocation;
  }

  return {
    ...location,
    invalidDirections: value,
  };
}

function createEmptyConnections(): Record<Direction, string> {
  return {
    north: "",
    east: "",
    south: "",
    west: "",
  };
}

function getLocationConnections(
  graph: WorldGraphDoc | null,
  locationId: WorldSlug | null,
): Record<Direction, string> {
  const connections = createEmptyConnections();
  if (!graph || !locationId || !graph.nodes[locationId]) {
    return connections;
  }

  for (const direction of ALL_DIRECTIONS) {
    connections[direction] = graph.nodes[locationId].connections[direction] ?? "";
  }

  return connections;
}

function finalizeLocationDocForSave(
  location: WorldEngineLocationDoc,
  isNewLocation: boolean,
  existingIds: Iterable<string>,
): WorldEngineLocationDoc {
  const trimmedId = location.id.trim();
  if (!isNewLocation) {
    return trimmedId === location.id ? location : { ...location, id: trimmedId };
  }

  if (trimmedId) {
    const uniqueId = buildUniqueLocationId(trimmedId, existingIds, location.id);
    return uniqueId === location.id ? location : { ...location, id: uniqueId };
  }

  const derivedId = buildUniqueLocationId(
    slugifyLocationId(location.title),
    existingIds,
    location.id,
  );

  if (derivedId === location.id) {
    return location;
  }
  return { ...location, id: derivedId };
}

const WorldEngineEditorPopup: React.FC<WorldEngineEditorPopupProps> = ({
  locations,
  graph,
  currentLocationId,
  onSaveLocation,
  onSaveGraph,
  onDeleteLocation,
  onClose,
}) => {
  const [localLocations, setLocalLocations] = useState<Record<WorldSlug, WorldEngineLocationDoc>>(locations);
  const [localGraph, setLocalGraph] = useState<WorldGraphDoc | null>(graph);

  useEffect(() => {
    setLocalLocations(locations);
  }, [locations]);

  useEffect(() => {
    setLocalGraph(graph);
  }, [graph]);

  const initialLocationId = currentLocationId ?? Object.keys(localLocations)[0] ?? null;
  const [selectedLocationId, setSelectedLocationId] = useState<WorldSlug | null>(
    initialLocationId,
  );
  const [isNewLocation, setIsNewLocation] = useState(false);
  const [editedLocation, setEditedLocation] = useState<WorldEngineLocationDoc>(
    initialLocationId && localLocations[initialLocationId]
      ? { ...localLocations[initialLocationId] }
      : makeEmptyLocation(""),
  );
  const [tagsInput, setTagsInput] = useState(() => stringifyStringArray(
    initialLocationId && localLocations[initialLocationId]
      ? localLocations[initialLocationId].tags
      : undefined,
  ));
  const [atmosphereInput, setAtmosphereInput] = useState(() => stringifyStringArray(
    initialLocationId && localLocations[initialLocationId]
      ? localLocations[initialLocationId].atmosphere
      : undefined,
  ));
  const [invalidDirections, setInvalidDirections] = useState<Record<Direction, boolean>>(() => getInvalidDirectionMap(
    initialLocationId && localLocations[initialLocationId]
      ? localLocations[initialLocationId].invalidDirections
      : undefined,
  ));
  const [notableFeaturesInput, setNotableFeaturesInput] = useState(() => stringifyStringArray(
    initialLocationId && localLocations[initialLocationId]
      ? localLocations[initialLocationId].notableFeatures
      : undefined,
  ));
  const [graphConnections, setGraphConnections] = useState<Record<Direction, string>>(
    () => getLocationConnections(localGraph, initialLocationId),
  );
  const [isStart, setIsStart] = useState(localGraph?.start === initialLocationId);
  const [saveStatus, setSaveStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const locationIds = useMemo(() => Object.keys(localLocations), [localLocations]);
  const locationList = useMemo(
    () => Object.values(localLocations) as WorldEngineLocationDoc[],
    [localLocations],
  );

  const syncArrayFieldInputs = useCallback((location: WorldEngineLocationDoc) => {
    setTagsInput(stringifyStringArray(location.tags));
    setInvalidDirections(getInvalidDirectionMap(location.invalidDirections));
    setAtmosphereInput(stringifyStringArray(location.atmosphere));
    setNotableFeaturesInput(stringifyStringArray(location.notableFeatures));
  }, []);

  const selectLocation = useCallback((id: WorldSlug | null) => {
    setSelectedLocationId(id);
    setIsNewLocation(false);
    setSaveStatus("");

    if (id && localLocations[id]) {
      const nextLocation = { ...localLocations[id] };
      setEditedLocation(nextLocation);
      syncArrayFieldInputs(nextLocation);
      setGraphConnections(getLocationConnections(localGraph, id));
      setIsStart(localGraph?.start === id);
      return;
    }

    const emptyLocation = makeEmptyLocation(id ?? "");
    setEditedLocation(emptyLocation);
    syncArrayFieldInputs(emptyLocation);
    setGraphConnections(createEmptyConnections());
    setIsStart(false);
  }, [localGraph, localLocations, syncArrayFieldInputs]);

  useEffect(() => {
    if (isNewLocation) {
      return;
    }

    const nextLocationId = currentLocationId && localLocations[currentLocationId]
      ? currentLocationId
      : Object.keys(localLocations)[0] ?? null;
    selectLocation(nextLocationId);
  }, [currentLocationId, isNewLocation, localLocations, selectLocation]);

  const createNewLocation = useCallback(() => {
    setSelectedLocationId(null);
    setIsNewLocation(true);
    const emptyLocation = makeEmptyLocation("");
    setEditedLocation(emptyLocation);
    syncArrayFieldInputs(emptyLocation);
    setGraphConnections(createEmptyConnections());
    setIsStart(false);
    setSaveStatus("");
  }, [syncArrayFieldInputs]);

  const updateLocationField = useCallback(
    (
      key: keyof WorldEngineLocationDoc,
      value: WorldEngineLocationDoc[keyof WorldEngineLocationDoc],
    ) => {
      setEditedLocation((previousLocation) => ({
        ...previousLocation,
        [key]: value,
      }));
    },
    [],
  );

  const handleSave = useCallback(async (): Promise<boolean> => {
    if (!editedLocation.title.trim() || !editedLocation.description.trim()) {
      setSaveStatus("Title and description are required.");
      return false;
    }

    if (!localGraph) {
      setSaveStatus("No graph is loaded.");
      return false;
    }

    const locationWithDirections = withOptionalDirectionArray(
      editedLocation,
      getInvalidDirectionsFromMap(invalidDirections),
    );
    const locationDraft = withOptionalStringArray(
      withOptionalStringArray(
        withOptionalStringArray(locationWithDirections, "tags", parseStringArray(tagsInput)),
        "atmosphere",
        parseStringArray(atmosphereInput),
      ),
      "notableFeatures",
      parseStringArray(notableFeaturesInput),
    );

    const locationToSave = finalizeLocationDocForSave(
      locationDraft,
      isNewLocation,
      Object.keys(localLocations),
    );

    setIsSaving(true);
    setSaveStatus("Saving...");

    const didSaveLocation = await onSaveLocation(locationToSave);
    if (!didSaveLocation) {
      setIsSaving(false);
      setSaveStatus("Failed to save location.");
      return false;
    }

    const locationId = locationToSave.id;
    const updatedNodes = { ...localGraph.nodes };
    const existingNode = updatedNodes[locationId] ?? {
      id: locationId,
      kind: "location" as const,
      connections: {},
    };

    const nextConnections = Object.fromEntries(
      ALL_DIRECTIONS.map((direction) => [direction, graphConnections[direction] || null]),
    ) as Record<Direction, WorldSlug | null>;

    for (const direction of ALL_DIRECTIONS) {
      const previousTarget = existingNode.connections[direction] ?? null;
      const nextTarget = nextConnections[direction] ?? null;
      const oppositeDirection = OPPOSITE_DIRECTION[direction];

      if (
        previousTarget &&
        previousTarget !== nextTarget &&
        updatedNodes[previousTarget]?.connections?.[oppositeDirection] === locationId
      ) {
        updatedNodes[previousTarget] = {
          ...updatedNodes[previousTarget],
          connections: {
            ...updatedNodes[previousTarget].connections,
            [oppositeDirection]: null,
          },
        };
      }

      if (nextTarget && updatedNodes[nextTarget]) {
        updatedNodes[nextTarget] = {
          ...updatedNodes[nextTarget],
          connections: {
            ...updatedNodes[nextTarget].connections,
            [oppositeDirection]: locationId,
          },
        };
      }
    }

    updatedNodes[locationId] = {
      ...existingNode,
      id: locationId,
      kind: "location",
      connections: nextConnections,
    };

    const updatedGraph: WorldGraphDoc = {
      ...localGraph,
      nodes: updatedNodes,
      start: isStart ? locationId : localGraph.start,
    };

    const didSaveGraph = await onSaveGraph(updatedGraph);
    setIsSaving(false);
    setSaveStatus(didSaveGraph ? "Saved." : "Failed to save graph.");
    if (didSaveGraph) {
      setIsNewLocation(false);
      setSelectedLocationId(locationId);
      setEditedLocation({ ...locationToSave });
      syncArrayFieldInputs(locationToSave);
      setLocalLocations((previousLocations) => {
        const nextLocations = { ...previousLocations };
        if (editedLocation.id && editedLocation.id !== locationId) {
          delete nextLocations[editedLocation.id];
        }
        nextLocations[locationId] = { ...locationToSave };
        return nextLocations;
      });
      setLocalGraph(updatedGraph);
    }
    return didSaveGraph;
  }, [
    atmosphereInput,
    editedLocation,
    graphConnections,
    invalidDirections,
    isNewLocation,
    isStart,
    localGraph,
    localLocations,
    notableFeaturesInput,
    onSaveGraph,
    onSaveLocation,
    syncArrayFieldInputs,
    tagsInput,
  ]);

  const handleDelete = useCallback(async (): Promise<boolean> => {
    if (!selectedLocationId || isNewLocation) {
      setSaveStatus("Select an existing location to delete.");
      return false;
    }

    if (isStart) {
      setSaveStatus("The start location cannot be deleted.");
      return false;
    }

    const locationTitle = localLocations[selectedLocationId]?.title || selectedLocationId;
    const confirmed = globalThis.confirm(
      `Delete '${locationTitle}'? This will remove the location and its graph links.`,
    );

    if (!confirmed) {
      return false;
    }

    setIsSaving(true);
    setSaveStatus("Deleting...");

    const nextLocationId = await onDeleteLocation(selectedLocationId);
    if (!nextLocationId) {
      setIsSaving(false);
      setSaveStatus("Failed to delete location.");
      return false;
    }

    const updatedLocations = { ...localLocations };
    delete updatedLocations[selectedLocationId];

    const updatedGraph = localGraph
      ? pruneWorldGraphForDeletedLocation(localGraph, selectedLocationId, nextLocationId)
      : null;

    const fallbackLocationId = nextLocationId;
    const fallbackLocation = fallbackLocationId ? updatedLocations[fallbackLocationId] : undefined;

    setLocalLocations(updatedLocations);
    setLocalGraph(updatedGraph);
    setIsNewLocation(false);
    setSelectedLocationId(fallbackLocationId);
    setEditedLocation(fallbackLocation ? { ...fallbackLocation } : makeEmptyLocation(""));
    syncArrayFieldInputs(fallbackLocation ?? makeEmptyLocation(""));
    setGraphConnections(getLocationConnections(updatedGraph, fallbackLocationId));
    setIsStart(updatedGraph?.start === fallbackLocationId);

    setIsSaving(false);
    setSaveStatus("Deleted.");
    return true;
  }, [
    isNewLocation,
    isStart,
    localGraph,
    localLocations,
    onDeleteLocation,
    selectedLocationId,
    syncArrayFieldInputs,
  ]);

  const connectionExists = useCallback((id: string) => Boolean(id && localLocations[id]), [localLocations]);

  return (
    <div className="worldengine-editor">
      <div className="worldengine-editor__header">
        <strong>WorldEngine Editor</strong>
        {onClose && (
          <button
            type="button"
            className="worldengine-button worldengine-button--small"
            onClick={onClose}
          >
            Close
          </button>
        )}
      </div>

      <div className="worldengine-editor__layout">
        <aside className="worldengine-editor__sidebar">
          <div className="worldengine-editor__section-title">
            Locations ({Object.keys(localLocations).length + (isNewLocation ? 1 : 0)})
          </div>

          <div className="worldengine-editor__location-list">
            {locationList.map((location) => {
              const isSelected = selectedLocationId === location.id;
              return (
                <div
                  key={location.id}
                  className={[
                    "worldengine-editor__location-item",
                    isSelected ? "worldengine-editor__location-item--selected" : "",
                  ].filter(Boolean).join(" ")}
                  onClick={() => selectLocation(location.id)}
                >
                  <span>
                    {location.title || location.id}
                    <span className="worldengine-editor__location-meta"> ({location.id})</span>
                  </span>
                  {localGraph?.start === location.id && (
                    <span className="worldengine-editor__start-badge">★ start</span>
                  )}
                </div>
              );
            })}

            {isNewLocation && (
              <div className="worldengine-editor__new-item">
                New location draft
              </div>
            )}
          </div>
          <div className="worldengine-editor__sidebar-actions">
            <button type="button" className="worldengine-button worldengine-button--small" onClick={createNewLocation}>
              + New Location
            </button>
          </div>
        </aside>

        {(selectedLocationId || isNewLocation) && (
          <section className="worldengine-editor__main">
            <div className="worldengine-editor__main-scroll">
              <div className="worldengine-editor__section-title">
                Editing: {editedLocation.title || (isNewLocation ? "New location" : selectedLocationId)}
              </div>

              <div className="worldengine-editor__form">
                <label className="worldengine-editor__label" htmlFor="worldengine-editor-id">
                  ID
                </label>
                <input
                  id="worldengine-editor-id"
                  className="worldengine-editor__input"
                  value={editedLocation.id}
                  placeholder={isNewLocation ? "Leave blank to auto-generate from title" : ""}
                  disabled={!isNewLocation}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    updateLocationField("id", event.target.value)}
                />

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-title">
                  Title
                </label>
                <input
                  id="worldengine-editor-title"
                  className="worldengine-editor__input"
                  value={editedLocation.title}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    updateLocationField("title", event.target.value)}
                />

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-description">
                  Description
                </label>
                <textarea
                  id="worldengine-editor-description"
                  className="worldengine-editor__textarea"
                  value={editedLocation.description}
                  onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
                    updateLocationField("description", event.target.value)}
                />

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-space-kind">
                  Space Kind
                </label>
                <select
                  id="worldengine-editor-space-kind"
                  className="worldengine-editor__input"
                  value={editedLocation.spaceKind ?? ""}
                  onChange={(event: React.ChangeEvent<HTMLSelectElement>) =>
                    updateLocationField(
                      "spaceKind",
                      (event.target.value || undefined) as WorldSpaceKind | undefined,
                    )}
                >
                  <option value="">Unspecified</option>
                  {WORLD_SPACE_KINDS.map((spaceKind) => (
                    <option key={spaceKind} value={spaceKind}>
                      {spaceKind}
                    </option>
                  ))}
                </select>

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-tags">
                  Tags (comma-separated)
                </label>
                <input
                  id="worldengine-editor-tags"
                  className="worldengine-editor__input"
                  value={tagsInput}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setTagsInput(event.target.value)}
                />

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-invalid-directions">
                  Invalid Directions
                </label>
                <div
                  id="worldengine-editor-invalid-directions"
                  className="worldengine-editor__connections"
                >
                  {ALL_DIRECTIONS.map((direction) => (
                    <label
                      key={direction}
                      className="worldengine-editor__label worldengine-editor__label--checkbox"
                      htmlFor={`worldengine-invalid-direction-${direction}`}
                    >
                      <input
                        id={`worldengine-invalid-direction-${direction}`}
                        type="checkbox"
                        checked={invalidDirections[direction]}
                        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                          setInvalidDirections((previousDirections) => ({
                            ...previousDirections,
                            [direction]: event.target.checked,
                          }))}
                      />
                      {direction.charAt(0).toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-atmosphere">
                  Atmosphere (comma-separated)
                </label>
                <input
                  id="worldengine-editor-atmosphere"
                  className="worldengine-editor__input"
                  value={atmosphereInput}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setAtmosphereInput(event.target.value)}
                />

                <label className="worldengine-editor__label" htmlFor="worldengine-editor-features">
                  Notable Features (comma-separated)
                </label>
                <input
                  id="worldengine-editor-features"
                  className="worldengine-editor__input"
                  value={notableFeaturesInput}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setNotableFeaturesInput(event.target.value)}
                />
              </div>

              <div className="worldengine-editor__section-title">
                Connections
              </div>

              <datalist id="worldengine-location-ids">
                {locationIds.map((locationId) => (
                  <option key={locationId} value={locationId} label={localLocations[locationId]?.title || locationId} />
                ))}
              </datalist>

              <div className="worldengine-editor__connections">
                {ALL_DIRECTIONS.map((direction) => {
                  const connectionId = graphConnections[direction];
                  const exists = connectionExists(connectionId);
                  return (
                    <div key={direction}>
                      <label className="worldengine-editor__label" htmlFor={`worldengine-connection-${direction}`}>
                        {direction.charAt(0).toUpperCase() + direction.slice(1)}
                        {exists && (
                          <span className="worldengine-editor__connection-badge worldengine-editor__connection-badge--ok">
                            ✓
                          </span>
                        )}
                        {connectionId && !exists && (
                          <span className="worldengine-editor__connection-badge worldengine-editor__connection-badge--orphan">
                            ⚠ orphan
                          </span>
                        )}
                      </label>
                      <input
                        id={`worldengine-connection-${direction}`}
                        className="worldengine-editor__input"
                        list="worldengine-location-ids"
                        value={connectionId}
                        placeholder="Location ID or leave empty"
                        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                          setGraphConnections((previousConnections) => ({
                            ...previousConnections,
                            [direction]: event.target.value,
                          }))}
                      />
                    </div>
                  );
                })}
              </div>

              <label className="worldengine-editor__label worldengine-editor__label--checkbox" htmlFor="worldengine-editor-start">
                <input
                  id="worldengine-editor-start"
                  type="checkbox"
                  checked={isStart}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => setIsStart(event.target.checked)}
                />
                Set as start location
              </label>
            </div>
          </section>
        )}
      </div>

      <div className="worldengine-editor__actions">
        {saveStatus && <span className="worldengine-editor__status">{saveStatus}</span>}
        <button
          type="button"
          className="worldengine-button worldengine-button--small"
          onClick={() => void handleDelete()}
          disabled={isSaving || !selectedLocationId || isNewLocation || isStart}
        >
          Delete
        </button>
        <button
          type="button"
          className="worldengine-button"
          onClick={() => void handleSave()}
          disabled={isSaving || (!selectedLocationId && !isNewLocation)}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default WorldEngineEditorPopup;
