import type {
  SourceLoreEntry,
  WorldEngineDoc,
} from "../../interfaces/WorldEngine.ts";
import { encodeWorldEngineDoc } from "./yamlCodec.ts";
import { serializeWorldEngineBlock } from "./blockParser.ts";

export function createSourceLoreEntry(
  entryId: number,
  content: string,
  keys: string[] = ["WorldEngine"],
): SourceLoreEntry {
  return {
    entryId,
    keys,
    comment: `Entry ${entryId}`,
    content,
  };
}

export function createManagedEntry(
  entryId: number,
  doc: WorldEngineDoc,
  prefixText = "",
): SourceLoreEntry {
  return createSourceLoreEntry(
    entryId,
    serializeWorldEngineBlock(prefixText, encodeWorldEngineDoc(doc)),
  );
}
