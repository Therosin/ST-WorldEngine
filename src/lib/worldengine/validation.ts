import type {
  Direction,
  WorldEngineDoc,
  WorldEngineLocationDoc,
  WorldEngineWarning,
  WorldGraphDoc,
  WorldSpaceKind,
} from "../../interfaces/WorldEngine.ts";

export interface ValidationResult {
  valid: boolean;
  warning?: WorldEngineWarning;
}

const VALID_DIRECTIONS: Direction[] = ["north", "east", "south", "west"];
const VALID_SPACE_KINDS: WorldSpaceKind[] = ["room", "interior", "entrance", "building", "path", "hub", "exterior"];
const VALID_ENTITY_KINDS = new Set(["location", "item", "character"]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalStringArray(value: unknown): value is string[] | undefined {
  return value === undefined || (Array.isArray(value) && value.every((item) => typeof item === "string"));
}

function isOptionalDirectionArray(value: unknown): value is Direction[] | undefined {
  return value === undefined ||
    (Array.isArray(value) && value.every((item) => VALID_DIRECTIONS.includes(item as Direction)));
}

function isOptionalSpaceKind(value: unknown): value is WorldSpaceKind | undefined {
  return value === undefined || VALID_SPACE_KINDS.includes(value as WorldSpaceKind);
}

function createInvalidDocWarning(
  doc: Partial<WorldEngineDoc>,
  message: string,
): WorldEngineWarning {
  return {
    code: "invalid-doc",
    docId: typeof doc.id === "string" ? doc.id : undefined,
    message,
  };
}

function validateLocationDoc(doc: Partial<WorldEngineLocationDoc>): ValidationResult {
  if (typeof doc.id !== "string" || !doc.id.trim()) {
    return { valid: false, warning: createInvalidDocWarning(doc, "WorldEngine location documents require a non-empty id.") };
  }

  if (typeof doc.title !== "string" || !doc.title.trim()) {
    return { valid: false, warning: createInvalidDocWarning(doc, `Location '${doc.id}' is missing a title.`) };
  }

  if (typeof doc.description !== "string" || !doc.description.trim()) {
    return { valid: false, warning: createInvalidDocWarning(doc, `Location '${doc.id}' is missing a description.`) };
  }

  if (!isOptionalSpaceKind(doc.spaceKind)) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `Location '${doc.id}' has an invalid spaceKind.`,
      ),
    };
  }

  if (
    !isOptionalStringArray(doc.tags) ||
    !isOptionalDirectionArray(doc.invalidDirections) ||
    !isOptionalStringArray(doc.atmosphere) ||
    !isOptionalStringArray(doc.notableFeatures) ||
    !isOptionalStringArray(doc.items) ||
    !isOptionalStringArray(doc.characters)
  ) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `Location '${doc.id}' has one or more fields with invalid array values.`,
      ),
    };
  }

  return { valid: true };
}

function validateGraphNode(nodeId: string, node: unknown): ValidationResult {
  if (!isPlainObject(node)) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: nodeId,
        message: `Graph node '${nodeId}' must be an object.`,
      },
    };
  }

  if (node.kind !== "location") {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: nodeId,
        message: `Graph node '${nodeId}' must use kind 'location'.`,
      },
    };
  }

  if (node.id !== nodeId) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: nodeId,
        message: `Graph node '${nodeId}' must declare a matching id.`,
      },
    };
  }

  if (!isPlainObject(node.connections)) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: nodeId,
        message: `Graph node '${nodeId}' must provide a connections object.`,
      },
    };
  }

  for (const [direction, target] of Object.entries(node.connections)) {
    if (!VALID_DIRECTIONS.includes(direction as Direction)) {
      return {
        valid: false,
        warning: {
          code: "invalid-graph",
          docId: nodeId,
          message: `Graph node '${nodeId}' uses an invalid direction '${direction}'.`,
        },
      };
    }

    if (!(target === null || typeof target === "string")) {
      return {
        valid: false,
        warning: {
          code: "invalid-graph",
          docId: nodeId,
          message: `Graph node '${nodeId}' has an invalid target for direction '${direction}'.`,
        },
      };
    }
  }

  return { valid: true };
}

function validateGraphDoc(doc: Partial<WorldGraphDoc>): ValidationResult {
  if (doc.id !== "world-graph") {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: typeof doc.id === "string" ? doc.id : undefined,
        message: "WorldEngine graph documents must use id 'world-graph'.",
      },
    };
  }

  if (typeof doc.title !== "string" || !doc.title.trim()) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: doc.id,
        message: "WorldEngine graph documents require a title.",
      },
    };
  }

  if (typeof doc.start !== "string" || !doc.start.trim()) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: doc.id,
        message: "WorldEngine graph documents require a valid start location id.",
      },
    };
  }

  if (doc.currentLocationId !== undefined && typeof doc.currentLocationId !== "string") {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: doc.id,
        message: "Graph currentLocationId must be a string when provided.",
      },
    };
  }

  if (!isPlainObject(doc.nodes)) {
    return {
      valid: false,
      warning: {
        code: "invalid-graph",
        docId: doc.id,
        message: "WorldEngine graph documents require a nodes object.",
      },
    };
  }

  for (const [nodeId, node] of Object.entries(doc.nodes)) {
    const nodeValidation = validateGraphNode(nodeId, node);
    if (!nodeValidation.valid) {
      return nodeValidation;
    }
  }

  return { valid: true };
}

export function validateWorldEngineDoc(doc: WorldEngineDoc): ValidationResult {
  if (!doc || typeof doc !== "object") {
    return {
      valid: false,
      warning: createInvalidDocWarning({}, "WorldEngine document must be an object."),
    };
  }

  if (doc.kind === "graph") {
    return validateGraphDoc(doc);
  }

  if (!VALID_ENTITY_KINDS.has(doc.kind)) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        "WorldEngine documents must use one of: location, item, character, graph.",
      ),
    };
  }

  if (doc.kind === "location") {
    return validateLocationDoc(doc);
  }

  if (typeof doc.id !== "string" || !doc.id.trim()) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `WorldEngine ${doc.kind} documents require a non-empty id.`,
      ),
    };
  }

  if (typeof doc.title !== "string" || !doc.title.trim()) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `WorldEngine ${doc.kind} documents require a title.`,
      ),
    };
  }

  if (typeof doc.description !== "string" || !doc.description.trim()) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `WorldEngine ${doc.kind} documents require a description.`,
      ),
    };
  }

  if (!isOptionalStringArray(doc.tags)) {
    return {
      valid: false,
      warning: createInvalidDocWarning(
        doc,
        `WorldEngine ${doc.kind} document '${doc.id}' has invalid tags.`,
      ),
    };
  }

  return { valid: true };
}
