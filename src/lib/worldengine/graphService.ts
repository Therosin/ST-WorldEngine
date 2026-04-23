import type {
  ParsedWorldEngineEntry,
  WorldEngineLocationDoc,
  WorldEngineWarning,
  WorldGraphNode,
  WorldGraphDoc,
  WorldSlug,
  WorldState,
} from "../../interfaces/WorldEngine.ts";

export interface BuildWorldStateResult {
  worldState: WorldState;
}

function createWarning(
  code: WorldEngineWarning["code"],
  message: string,
  docId?: WorldSlug,
): WorldEngineWarning {
  return { code, message, docId };
}

export function buildWorldState(
  entries: ParsedWorldEngineEntry[],
  initialWarnings: WorldEngineWarning[] = [],
): BuildWorldStateResult {
  const warnings = [...initialWarnings];
  const locationsById: Record<WorldSlug, WorldEngineLocationDoc> = {};
  const graphDocs: WorldGraphDoc[] = [];

  for (const entry of entries) {
    if (entry.doc.kind === "graph") {
      graphDocs.push(entry.doc);
      continue;
    }

    if (entry.doc.kind !== "location") {
      continue;
    }

    if (locationsById[entry.doc.id]) {
      warnings.push(
        createWarning(
          "duplicate-id",
          `Duplicate WorldEngine document id '${entry.doc.id}' was skipped.`,
          entry.doc.id,
        ),
      );
      continue;
    }

    locationsById[entry.doc.id] = entry.doc;
  }

  let graph: WorldGraphDoc | undefined;

  if (graphDocs.length === 0) {
    warnings.push(createWarning("missing-graph", "No valid WorldEngine graph document was found."));
  } else if (graphDocs.length > 1) {
    warnings.push(
      createWarning(
        "multiple-graphs",
        `Multiple WorldEngine graph documents were found (${graphDocs.length}).`,
        "world-graph",
      ),
    );
  } else {
    graph = graphDocs[0];
  }

  let currentLocationId: WorldSlug | undefined;

  if (graph) {
    const nodeIds = Object.keys(graph.nodes);

    for (const nodeId of nodeIds) {
      if (!locationsById[nodeId]) {
        warnings.push(
          createWarning(
            "missing-location",
            `Graph node '${nodeId}' does not have a matching location document.`,
            nodeId,
          ),
        );
      }

      for (const [direction, targetId] of Object.entries(graph.nodes[nodeId].connections)) {
        if (!targetId) {
          continue;
        }

        if (!locationsById[targetId]) {
          warnings.push(
            createWarning(
              "missing-location",
              `Graph node '${nodeId}' points ${direction} to missing location '${targetId}'.`,
              nodeId,
            ),
          );
        }
      }
    }

    if (!locationsById[graph.start]) {
      warnings.push(
        createWarning(
          "invalid-graph",
          `Graph start location '${graph.start}' does not exist.`,
          graph.start,
        ),
      );
    } else if (graph.currentLocationId && locationsById[graph.currentLocationId]) {
      currentLocationId = graph.currentLocationId;
    } else {
      if (graph.currentLocationId && !locationsById[graph.currentLocationId]) {
        warnings.push(
          createWarning(
            "missing-location",
            `Graph current location '${graph.currentLocationId}' does not exist; falling back to start.`,
            graph.currentLocationId,
          ),
        );
      }

      currentLocationId = graph.start;
    }
  }

  return {
    worldState: {
      locationsById,
      graph,
      currentLocationId,
      warnings,
    },
  };
}

export function pruneWorldGraphForDeletedLocation(
  graph: WorldGraphDoc,
  deletedLocationId: WorldSlug,
  fallbackCurrentLocationId?: WorldSlug | null,
): WorldGraphDoc | null {
  if (graph.start === deletedLocationId) {
    return null;
  }

  const nextNodes = Object.fromEntries(
    Object.entries(graph.nodes)
      .filter(([nodeId]) => nodeId !== deletedLocationId)
      .map(([nodeId, node]) => [
        nodeId,
        {
          ...node,
          connections: Object.fromEntries(
            Object.entries(node.connections).map(([direction, targetId]) => [
              direction,
              targetId === deletedLocationId ? null : targetId,
            ]),
          ) as WorldGraphNode["connections"],
        },
      ]),
  ) as Record<WorldSlug, WorldGraphNode>;
  const nextCurrentLocationId = fallbackCurrentLocationId && nextNodes[fallbackCurrentLocationId]
    ? fallbackCurrentLocationId
    : graph.start;

  return {
    ...graph,
    currentLocationId: graph.currentLocationId === deletedLocationId
      ? nextCurrentLocationId
      : graph.currentLocationId,
    nodes: nextNodes,
  };
}
