/**
 * Copyright (C) 2026 Theros <https://github.com/therosin>
 *
 * This file is part of ST-WorldEngine.
 *
 * ST-WorldEngine is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * ST-WorldEngine is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with ST-WorldEngine.  If not, see <https://www.gnu.org/licenses/>.
 */

export type WorldKind = "location" | "item" | "character" | "graph";
export type Direction = "north" | "east" | "south" | "west";
export type WorldSpaceKind = "room" | "interior" | "entrance" | "building" | "path" | "hub" | "exterior";
export type WorldSlug = string;
export const WORLD_SPACE_KINDS: WorldSpaceKind[] = [
  "room",
  "interior",
  "entrance",
  "building",
  "path",
  "hub",
  "exterior",
];
export type WorldEngineWarningCode =
  | "missing-block"
  | "multiple-blocks"
  | "non-trailing-block"
  | "yaml-parse-failed"
  | "invalid-doc"
  | "duplicate-id"
  | "missing-graph"
  | "multiple-graphs"
  | "invalid-graph"
  | "missing-location";

export interface WorldEngineBaseDoc {
  kind: Exclude<WorldKind, "graph">;
  id: WorldSlug;
  title: string;
  description: string;
  tags?: string[];
}

export interface WorldEngineLocationDoc extends WorldEngineBaseDoc {
  kind: "location";
  spaceKind?: WorldSpaceKind;
  invalidDirections?: Direction[];
  atmosphere?: string[];
  notableFeatures?: string[];
  items?: WorldSlug[];
  characters?: WorldSlug[];
}

export interface WorldEngineItemDoc extends WorldEngineBaseDoc {
  kind: "item";
}

export interface WorldEngineCharacterDoc extends WorldEngineBaseDoc {
  kind: "character";
}

export type WorldEngineEntityDoc =
  | WorldEngineLocationDoc
  | WorldEngineItemDoc
  | WorldEngineCharacterDoc;

export interface WorldGraphNode {
  id: WorldSlug;
  kind: "location";
  connections: Partial<Record<Direction, WorldSlug | null>>;
  generated?: boolean;
}

export interface WorldGraphDoc {
  kind: "graph";
  id: "world-graph";
  title: string;
  start: WorldSlug;
  currentLocationId?: WorldSlug;
  nodes: Record<WorldSlug, WorldGraphNode>;
}

export type WorldEngineDoc = WorldEngineEntityDoc | WorldGraphDoc;

/**
 * Raw ST world info entry shape you care about.
 * Normalized from CharacterBookEntry.
 */
export interface SourceLoreEntry {
  entryId: number;
  keys: string[];
  comment: string;
  content: string;
}

/**
 * Result of scanning an ST entry for <WorldEngine>...</WorldEngine>
 */
export interface ParsedWorldEngineEntry {
  source: SourceLoreEntry;

  /**
   * Original text before the trailing WorldEngine block.
   */
  prefixText: string;

  /**
   * Raw YAML text from inside the block.
   */
  yamlText: string;

  /**
   * Parsed structured document.
   */
  doc: WorldEngineDoc;
}

export interface WorldEngineWarning {
  code: WorldEngineWarningCode;
  message: string;
  entryId?: number;
  docId?: WorldSlug;
}

export interface WorldState {
  locationsById: Record<WorldSlug, WorldEngineLocationDoc>;
  graph?: WorldGraphDoc;
  currentLocationId?: WorldSlug;
  warnings: WorldEngineWarning[];
}

export interface WorldEngineChatState {
  version?: 1;
  datasourceName?: string;
  currentLocationId?: WorldSlug;
  previousLocationId?: WorldSlug;
}

export interface LoadWorldStateResult {
  entries: ParsedWorldEngineEntry[];
  worldState: WorldState;
  warnings: WorldEngineWarning[];
}
