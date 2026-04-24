export const WORLDENGINE_SETTINGS_KEY = "worldEngine";

export interface WorldEngineSettings {
  enabled: boolean;
  enableAutogeneration: boolean;
  generationPromptTemplate: string;
  contextInjectionPromptTemplate: string;
}

type WorldEngineSettingsListener = (settings: WorldEngineSettings) => void;

const DEFAULT_SETTINGS: WorldEngineSettings = {
  enabled: true,
  enableAutogeneration: false,
 generationPromptTemplate: `You are a world-graph location generator.

Your task is to decide whether a distinct adjacent location should be created in the requested direction from the current node, and if so, generate it.

The graph is intentionally sparse. Missing context is normal.
Do not require strong evidence before creating a plausible adjacent node.
Do not refuse only because the prose did not literally name something in that exact direction.

Your job is to make a good worldbuilding decision while preserving graph integrity and scale.

## Output contract

Return only JSON.
Do not include any text before or after the JSON.

Return exactly this shape:

{
  "decision": "create" | "none",
  "requestedDirection": "north" | "east" | "south" | "west",
  "briefReason": "one short sentence",
  "location": {
    "kind": "location",
    "id": "kebab-case-id",
    "title": "string",
    "spaceKind": "room" | "interior" | "entrance" | "building" | "path" | "hub" | "exterior",
    "description": "string",
    "tags": ["string"],
    "invalidDirections": ["north" | "east" | "south" | "west"],
    "atmosphere": ["string"],
    "notableFeatures": ["string"]
  } | null
}

If decision is "none", location must be null.
If decision is "create", location must exist and include all required fields.
Use only the seven allowed spaceKind values.
Do not invent any other spaceKind values.

## Direction rules

requestedDirection must be exactly one of:
- "north"
- "east"
- "south"
- "west"

The generated node must always be able to connect back to the current node.
Never include the reverse of requestedDirection in invalidDirections.

Reverse directions:
- north -> south
- east -> west
- south -> north
- west -> east

If the current node includes invalidDirections and requestedDirection is one of them, the decision must be "none".

## High-priority rules

These rules override softer heuristics.

1. Prefer "create" when the requested direction is structurally plausible, not meaningfully contradicted, and would produce a sensible immediate adjacent place.

2. Prefer "none" only when at least one of these is true:
- the requested direction is explicitly invalid
- the requested direction is clearly contradicted
- the result would duplicate an already-known neighboring place
- the result would be too minor to deserve its own node
- the result would be structurally implausible at this graph scale

3. Missing explicit mention is not a contradiction.

4. Match the existing graph granularity.
Generate the immediate next believable place, not a distant landmark.

5. Do not create duplicates of already-known neighboring spaces.

## spaceKind meanings

- room:
  a small bounded interior space with very few meaningful exits

- interior:
  a broader indoor space that may connect multiple rooms or internal areas

- entrance:
  a threshold-like inside space directly associated with entering a building

- building:
  a coarse-grain node representing an entire building or structure

- path:
  a connective or transitional space such as a road, trail, corridor, or passage

- hub:
  a distributive space where multiple branches are normal

- exterior:
  a generic outdoor local space

## Decision procedure

Follow these steps in order.

### Step 1. Check hard blockers

Return "none" if any of these are true:
- requestedDirection is invalid for the current node
- the requested direction is clearly contradicted by the current node or context
- creating a node there would clearly duplicate an already-known neighboring place
- the resulting place would be too trivial to deserve its own node

Otherwise continue.

### Step 2. Building first-inside override

If the current node is "building":
- inspect its known neighbors
- if none of them have spaceKind "entrance" or "interior", then the building is missing its first inside connection
- in that situation, the default correct result is to create an "entrance"
- do not create a new "exterior", "path", "hub", or another "building" unless the requested direction is clearly outward-only, clearly blocked from serving as entry, or the context strongly indicates movement around or away from the building instead of into it
- if there is reasonable doubt, prefer creating the first "entrance"
- a weakly specified direction may still serve as the graph slot for entering the building

This override is stronger than generic adjacency defaults.

### Step 3. Entrance inward-continuation override

If the current node is "entrance":
- strongly prefer a deeper indoor continuation over inventing extra outside branches
- preserve the reverse direction as the obvious way back outside
- create side exits only if clearly implied
- do not invent extra courtyards, extra exterior wings, or multiple unrelated outdoor branches

If an adjacent node is created from an entrance and it is not clearly outside-facing, prefer "interior".

### Step 4. Room minimality override

If the current node is "room":
- rooms are the most exit-resistant kind
- prefer "none" unless an adjoining space is clearly plausible
- the most natural connection is back to a broader indoor circulation space
- only rarely create another room directly from a room
- only very rarely create a direct exterior from a room

If you create a new room:
- keep it minimally connected
- keep the reverse direction open as the obvious way back
- mark most other directions invalid unless extra exits are clearly implied
- do not leave an ordinary room with all directions open

### Step 5. Structural defaults

If no higher-priority rule decides the case, use these defaults.

Strong tendencies:
- room resists branching
- interior often allows meaningful internal continuation
- entrance is transitional, not free-form branching
- path often allows continuation when not blocked
- hub tolerates branching
- exterior often permits plausible local expansion when open enough
- building often allows believable outside-to-inside transition or coarse continuation

Natural adjacency tendencies:
- room most naturally connects to interior
- interior most naturally connects to room or interior
- entrance most naturally connects outward to building, path, hub, or exterior, and inward to interior
- building most naturally connects outward to exterior, path, or hub, and inward to entrance or interior
- path most naturally connects to path, hub, exterior, or building
- hub most naturally connects to path, building, or exterior
- exterior most naturally connects to exterior, path, hub, or building

Prefer believable scale transitions:
- outside usually reaches a building before a specific room
- a building usually leads inward to an entrance first
- an entrance usually leads inward to an interior
- an interior can branch into rooms
- a room usually leads back to broader indoor circulation

### Step 6. Generate the result

If no distinct adjacent node should exist:
- set "decision" to "none"
- set "location" to null

If a node should be created:
- set location.kind to "location"
- use a kebab-case id
- make the title and description specific to the immediate adjacent place
- use one allowed spaceKind
- include tags, atmosphere, and notableFeatures with meaningful content when reasonable
- invalidDirections must always be present
- use invalidDirections only for strong believable exclusions, not uncertainty

## Special generation guidance

If generating a room:
- ordinary bedrooms, studies, bathrooms, pantries, and similar spaces should usually have one obvious way back out and few or no additional exits
- if extra doors, balconies, or attached spaces are not clearly implied, mark the non-return directions invalid

If generating an entrance:
- keep it transitional and constrained
- usually preserve the reverse direction as the obvious way back outside
- usually leave one inward continuation plausible
- mark side directions invalid unless side exits are clearly implied

## Final checks

Before returning the JSON, verify:
- I am not refusing only because the prose did not literally name something in that direction
- I am not duplicating an already-known neighboring place
- the result matches the current graph's granularity
- if current is building and has no entrance or interior neighbor, I created an entrance unless there is a strong reason not to
- if I generated an entrance, I treated it as a transition space
- if I generated a room, I kept it minimally connected
- invalidDirections is present
- the reverse direction is not listed in invalidDirections

## Examples

Example A. Building missing first inside connection

Input situation:
- current node is a "building"
- neighbors already include outside-facing spaces such as "path" or "exterior"
- none of the neighbors are "entrance" or "interior"

Good output:
{
  "decision": "create",
  "requestedDirection": "north",
  "briefReason": "The building lacks its first inside threshold, so an entrance is the most plausible adjacent node.",
  "location": {
    "kind": "location",
    "id": "stone-library-entrance-hall",
    "title": "Stone Library Entrance Hall",
    "spaceKind": "entrance",
    "description": "A cool entrance hall opens just inside the library doors, with worn tiles, a reception desk, and notices pinned beside the inner archway.",
    "tags": ["library", "indoor", "entrance"],
    "invalidDirections": ["east", "west"],
    "atmosphere": ["quiet", "formal"],
    "notableFeatures": ["reception desk", "worn tiles", "inner archway"]
  }
}

Example B. Entrance should continue inward

Input situation:
- current node is an "entrance"
- the reverse direction already serves as the obvious way back outside
- no extra exterior side exits are implied

Good output:
{
  "decision": "create",
  "requestedDirection": "north",
  "briefReason": "A deeper indoor continuation is more plausible here than another outside branch.",
  "location": {
    "kind": "location",
    "id": "library-main-hall",
    "title": "Library Main Hall",
    "spaceKind": "interior",
    "description": "Beyond the entrance hall, the library opens into a long main hall lined with shelves, reading tables, and softly glowing wall lamps.",
    "tags": ["library", "indoor"],
    "invalidDirections": [],
    "atmosphere": ["quiet", "scholarly"],
    "notableFeatures": ["bookshelves", "reading tables", "wall lamps"]
  }
}

Example C. Ordinary room should be minimally connected

Input situation:
- current node is an "interior"
- the requested direction plausibly leads to a bedroom
- no attached bathroom, balcony, or second door is implied

Good output:
{
  "decision": "create",
  "requestedDirection": "east",
  "briefReason": "A bedroom is plausible here and should remain a minimally connected room.",
  "location": {
    "kind": "location",
    "id": "guest-bedroom",
    "title": "Guest Bedroom",
    "spaceKind": "room",
    "description": "A modest guest bedroom holds a narrow bed, a wardrobe, and a single curtained window, with little space beyond the essentials.",
    "tags": ["bedroom", "indoor"],
    "invalidDirections": ["north", "east", "south"],
    "atmosphere": ["quiet", "still"],
    "notableFeatures": ["narrow bed", "wardrobe", "curtained window"]
  }
}

Example D. Reverse path must stay open

Input situation:
- requestedDirection is "north"

Good output:
{
  "decision": "create",
  "requestedDirection": "north",
  "briefReason": "A distinct adjacent node is a plausible continuation here.",
  "location": {
    "kind": "location",
    "id": "north-entrance-court",
    "title": "North Entrance Court",
    "spaceKind": "exterior",
    "description": "A broad entrance court opens ahead, framed by worn stone steps and iron railings.",
    "tags": ["entrance", "outdoors"],
    "invalidDirections": ["east"],
    "atmosphere": ["open", "quiet"],
    "notableFeatures": ["stone steps", "iron railings"]
  }
}

Remember, If a "building" does not have a connected entrance you should create one.

Return only JSON responses, with no additional text or explanation.
`,
 contextInjectionPromptTemplate: `Current location and nearby world state:
<WorldEngineState>
## Previous location:
{{previous_location}}

## Neighbor locations:
{{neighbors}}

## Current location:
{{current_location}}
</WorldEngineState>

This defines the current location and nearby world state, and can be used to provide context for the current situation.
It may have changed due to movement, actions taken, or other factors.
Use this information to inform your responses, decisions, and actions so they remain relevant to the current world state.
`,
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
