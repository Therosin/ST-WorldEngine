import type { SourceLoreEntry, WorldEngineDoc } from "../../interfaces/WorldEngine.ts";
import { extractWorldEngineBlock } from "./blockParser.ts";
import { decodeWorldEngineDoc } from "./yamlCodec.ts";

export const WORLDENGINE_BOOK_SUFFIX = "-WorldEngine";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeEntryCollection(entries: unknown): Record<string, unknown>[] {
  if (Array.isArray(entries)) {
    return entries.filter(isPlainObject);
  }

  if (isPlainObject(entries)) {
    return Object.values(entries).filter(isPlainObject);
  }

  return [];
}

export function isValidWorldEngineDatasourceName(name: string): boolean {
  return name.trim().endsWith(WORLDENGINE_BOOK_SUFFIX);
}

export function normalizeWorldInfoEntries(data: unknown): SourceLoreEntry[] {
  if (!isPlainObject(data)) {
    return [];
  }

  return normalizeEntryCollection(data.entries)
    .map((entry, index) => ({
      entryId: typeof entry.id === "number"
        ? entry.id
        : typeof entry.uid === "number"
        ? entry.uid
        : index,
      keys: Array.isArray(entry.keys)
        ? entry.keys.filter((key): key is string => typeof key === "string")
        : Array.isArray(entry.key)
        ? entry.key.filter((key): key is string => typeof key === "string")
        : [],
      comment: typeof entry.comment === "string" ? entry.comment : "",
      content: typeof entry.content === "string" ? entry.content : "",
    }));
}

function isGraphDoc(value: unknown): value is Extract<WorldEngineDoc, { kind: "graph" }> {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "graph";
}

export function hasWorldEngineGraphDocument(entries: SourceLoreEntry[]): boolean {
  return entries.some((entry) => {
    const block = extractWorldEngineBlock(entry.content);
    if (!block) {
      return false;
    }

    const decodeResult = decodeWorldEngineDoc(block.yamlText);
    return isGraphDoc(decodeResult.doc);
  });
}
