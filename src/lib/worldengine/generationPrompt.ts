import type {
  Direction,
  WorldEngineLocationDoc,
  WorldState,
} from "../../interfaces/WorldEngine.ts";

export interface GenerationPromptTemplates {
  generationPromptTemplate: string;
  contextInjectionPromptTemplate: string;
}

export interface GenerationPromptMessage {
  role: "system" | "user";
  content: string;
}

export interface BuildGenerationPromptInput {
  worldState: WorldState;
  requestedDirection: Direction;
  previousLocationId?: string;
  templates: GenerationPromptTemplates;
  outputSchema: Record<string, unknown>;
}

export interface BuildGenerationPromptResult {
  quietPrompt: string;
  promptMessages: GenerationPromptMessage[];
  variables: Record<string, string>;
  inputJson: string;
  worldContextJson: string;
}

function stringifyPretty(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function stringifyWorldContext(value: unknown): string {
  return renderYamlLike(value).trim();
}

function stringifySection(value: unknown): string {
  return stringifyWorldContext(value);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function formatScalar(value: unknown): string {
  if (value === null) {
    return "null";
  }

  if (typeof value === "boolean" || typeof value === "number") {
    return String(value);
  }

  if (typeof value !== "string") {
    return JSON.stringify(value);
  }

  if (value.length === 0) {
    return '""';
  }

  if (/[:#[\]{}&*?|>'"%@`]/.test(value) || value.trim() !== value) {
    return JSON.stringify(value);
  }

  return value;
}

function renderMultilineString(value: string, indent: number): string {
  const padding = " ".repeat(indent);
  const lines = value.split("\n");
  return [
    ">-",
    ...lines.map((line) => `${padding}${line}`),
  ].join(`\n${padding}`);
}

function renderYamlLike(value: unknown, indent = 0): string {
  const padding = " ".repeat(indent);

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }

    return value.map((item) => {
      if (isPlainObject(item) || Array.isArray(item)) {
        return `${padding}- ${renderYamlLike(item, indent + 2).trimStart()}`;
      }

      if (typeof item === "string" && item.includes("\n")) {
        return `${padding}- ${renderMultilineString(item, indent + 2)}`;
      }

      return `${padding}- ${formatScalar(item)}`;
    }).join("\n");
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value);
    if (entries.length === 0) {
      return "{}";
    }

    return entries.map(([key, entryValue]) => {
      if (isPlainObject(entryValue) || Array.isArray(entryValue)) {
        return `${padding}${key}:\n${renderYamlLike(entryValue, indent + 2)}`;
      }

      if (typeof entryValue === "string" && entryValue.includes("\n")) {
        return `${padding}${key}: ${renderMultilineString(entryValue, indent + 2)}`;
      }

      return `${padding}${key}: ${formatScalar(entryValue)}`;
    }).join("\n");
  }

  if (typeof value === "string" && value.includes("\n")) {
    return `${padding}${renderMultilineString(value, indent)}`;
  }

  return `${padding}${formatScalar(value)}`;
}

function toLocationSummary(location: WorldEngineLocationDoc | undefined):
  | Record<string, unknown>
  | null {
  if (!location) {
    return null;
  }

  return {
    id: location.id,
    title: location.title,
    spaceKind: location.spaceKind ?? null,
    description: location.description,
    tags: location.tags ?? [],
    invalidDirections: location.invalidDirections ?? [],
    atmosphere: location.atmosphere ?? [],
    notableFeatures: location.notableFeatures ?? [],
  };
}

function getNodeNeighborSummaries(
  state: WorldState,
  locationId: string,
): Record<Direction, Record<string, unknown> | null> {
  const result: Record<Direction, Record<string, unknown> | null> = {
    north: null,
    east: null,
    south: null,
    west: null,
  };

  if (!state.graph) {
    return result;
  }

  const node = state.graph.nodes[locationId];
  if (!node) {
    return result;
  }

  for (const direction of Object.keys(result) as Direction[]) {
    const neighborId = node.connections[direction];
    if (!neighborId) {
      continue;
    }

    const neighbor = state.locationsById[neighborId];
    if (!neighbor) {
      continue;
    }

    result[direction] = toLocationSummary(neighbor);
  }

  return result;
}

function getNeighborSummaries(state: WorldState): Record<Direction, Record<string, unknown> | null> {
  const result: Record<Direction, Record<string, unknown> | null> = {
    north: null,
    east: null,
    south: null,
    west: null,
  };

  if (!state.currentLocationId) {
    return result;
  }

  const directNeighbors = getNodeNeighborSummaries(state, state.currentLocationId);

  for (const direction of Object.keys(result) as Direction[]) {
    const directNeighbor = directNeighbors[direction];
    if (!directNeighbor || typeof directNeighbor.id !== "string") {
      continue;
    }

    result[direction] = {
      ...directNeighbor,
      neighbors: getNodeNeighborSummaries(state, directNeighbor.id),
    };
  }

  return result;
}

function findArrivalDirection(
  state: WorldState,
  previousLocationId?: string,
): Direction | null {
  if (!state.graph || !state.currentLocationId || !previousLocationId) {
    return null;
  }

  const node = state.graph.nodes[state.currentLocationId];
  if (!node) {
    return null;
  }

  for (const direction of Object.keys(node.connections) as Direction[]) {
    if (node.connections[direction] === previousLocationId) {
      return direction;
    }
  }

  return null;
}

function splitTemplateAroundInput(template: string): { before: string; after: string; hasInputToken: boolean } {
  const match = template.match(/{{\s*(INPUT_JSON|input_json)\s*}}/);
  if (!match || match.index === undefined) {
    return {
      before: template,
      after: "",
      hasInputToken: false,
    };
  }

  return {
    before: template.slice(0, match.index),
    after: template.slice(match.index + match[0].length),
    hasInputToken: true,
  };
}

function trimTrailingInputLabel(value: string): string {
  return value.replace(/\n?\s*Input:\s*$/i, "").trim();
}

function trimLeadingOutputLabel(value: string): string {
  return value.replace(/^\s*Output:\s*/i, "").trim();
}

function buildTemplateVariables(input: BuildGenerationPromptInput): {
  variables: Record<string, string>;
  inputJson: string;
  worldContextJson: string;
} {
  const { worldState, previousLocationId, requestedDirection, outputSchema } = input;

  const worldContext = buildWorldContextObject(worldState, previousLocationId);
  const currentLocation = worldState.currentLocationId
    ? worldState.locationsById[worldState.currentLocationId]
    : undefined;
  const previousLocation = previousLocationId
    ? worldState.locationsById[previousLocationId]
    : undefined;
  const neighbors = worldContext.neighbors;
  const warnings = worldContext.warnings;
  const arrivalDirection = findArrivalDirection(worldState, previousLocationId);

  const inputObject = {
    requestedDirection,
    currentLocation: toLocationSummary(currentLocation),
    previousLocation: toLocationSummary(previousLocation),
    neighbors,
    graphCurrentLocationId: worldState.currentLocationId ?? null,
  };

  const outputSchemaJson = stringifyPretty(outputSchema);
  const worldContextJson = stringifyWorldContext(worldContext);
  const inputJson = stringifyPretty(inputObject);

  const variables: Record<string, string> = {
    requested_direction: requestedDirection,
    arrival_direction: arrivalDirection ?? "",
    space_kind: currentLocation?.spaceKind ?? "",
    previous_space_kind: previousLocation?.spaceKind ?? "",
    invalid_directions: stringifySection(currentLocation?.invalidDirections ?? []),
    warnings: stringifySection(warnings ?? []),
    current_location: stringifySection(toLocationSummary(currentLocation)),
    previous_location: stringifySection(toLocationSummary(previousLocation)),
    neighbors: stringifySection(neighbors),
    current_location_json: stringifyPretty(toLocationSummary(currentLocation)),
    previous_location_json: stringifyPretty(toLocationSummary(previousLocation)),
    neighbors_json: stringifyPretty(neighbors),
    world_context: worldContextJson,
    output_schema_json: outputSchemaJson,
    input_json: inputJson,
    INPUT_JSON: inputJson,
    context_injection: "",
  };

  return {
    variables,
    inputJson,
    worldContextJson,
  };
}

export function replaceTemplateVariables(
  template: string,
  variables: Record<string, string>,
): string {
  return template.replace(/{{\s*([A-Za-z0-9_]+)\s*}}/g, (match, key: string) => {
    if (!(key in variables)) {
      return match;
    }

    return variables[key] ?? "";
  });
}

export function buildGenerationPrompt(
  input: BuildGenerationPromptInput,
): BuildGenerationPromptResult {
  const { templates } = input;
  const { variables, inputJson, worldContextJson } = buildTemplateVariables(input);

  const contextInjection = replaceTemplateVariables(
    templates.contextInjectionPromptTemplate,
    variables,
  ).trim();

  const variablesWithContext: Record<string, string> = {
    ...variables,
    context_injection: contextInjection,
  };

  const templateParts = splitTemplateAroundInput(templates.generationPromptTemplate);

  const generationSystemBody = trimTrailingInputLabel(replaceTemplateVariables(
    templateParts.before,
    variablesWithContext,
  ));
  const generationUserTail = trimLeadingOutputLabel(replaceTemplateVariables(
    templateParts.after,
    variablesWithContext,
  ));

  const systemPrompt = [contextInjection, generationSystemBody].filter(Boolean).join("\n\n").trim();
  const userPrompt = templateParts.hasInputToken
    ? [`Input:\n${inputJson}`, generationUserTail].filter(Boolean).join("\n\n").trim()
    : [`Input:\n${inputJson}`, "Return only the JSON response, with no additional text or explanation."].join("\n\n");

  const promptMessages: GenerationPromptMessage[] = [
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "user",
      content: userPrompt,
    },
  ];
  const quietPrompt = `System:\n${systemPrompt}\n\nUser:\n${userPrompt}`.trim();

  return {
    quietPrompt,
    promptMessages,
    variables: variablesWithContext,
    inputJson,
    worldContextJson,
  };
}

export function buildWorldContextObject(
  worldState: WorldState,
  previousLocationId?: string,
): Record<string, unknown> {
  const currentLocation = worldState.currentLocationId
    ? worldState.locationsById[worldState.currentLocationId]
    : undefined;
  const previousLocation = previousLocationId
    ? worldState.locationsById[previousLocationId]
    : undefined;

  return {
    currentLocationId: worldState.currentLocationId ?? null,
    currentLocation: toLocationSummary(currentLocation),
    previousLocationId: previousLocationId ?? null,
    previousLocation: toLocationSummary(previousLocation),
    neighbors: getNeighborSummaries(worldState),
    warnings: worldState.warnings.map((warning) => warning.message),
  };
}

export function buildContextInjectionPrompt(
  worldState: WorldState,
  previousLocationId: string | undefined,
  template: string,
): string {
  const worldContext = buildWorldContextObject(worldState, previousLocationId);
  const arrivalDirection = findArrivalDirection(worldState, previousLocationId);
  const variables: Record<string, string> = {
    world_context: stringifyWorldContext(worldContext),
    current_location: stringifySection(worldContext.currentLocation ?? null),
    previous_location: stringifySection(worldContext.previousLocation ?? null),
    neighbors: stringifySection(worldContext.neighbors ?? {}),
    requested_direction: "",
    arrival_direction: arrivalDirection ?? "",
    space_kind: isPlainObject(worldContext.currentLocation) && typeof worldContext.currentLocation.spaceKind === "string"
      ? worldContext.currentLocation.spaceKind
      : "",
    previous_space_kind:
      isPlainObject(worldContext.previousLocation) && typeof worldContext.previousLocation.spaceKind === "string"
        ? worldContext.previousLocation.spaceKind
        : "",
    invalid_directions:
      stringifySection(
        isPlainObject(worldContext.currentLocation) && Array.isArray(worldContext.currentLocation.invalidDirections)
          ? worldContext.currentLocation.invalidDirections
          : [],
      ),
    warnings: stringifySection(Array.isArray(worldContext.warnings) ? worldContext.warnings : []),
    current_location_json: stringifyPretty(worldContext.currentLocation ?? null),
    previous_location_json: stringifyPretty(worldContext.previousLocation ?? null),
    neighbors_json: stringifyPretty(worldContext.neighbors ?? {}),
  };

  return replaceTemplateVariables(template, variables).trim();
}
