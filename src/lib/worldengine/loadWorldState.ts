import type {
  LoadWorldStateResult,
  ParsedWorldEngineEntry,
  SourceLoreEntry,
  WorldEngineWarning,
} from "../../interfaces/WorldEngine.ts";
import {
  countWorldEngineBlocks,
  createMissingBlockWarning,
  createMultipleBlocksWarning,
  createNonTrailingBlockWarning,
  createParsedEntry,
  extractWorldEngineBlock,
  hasTrailingWorldEngineBlock,
} from "./blockParser.ts";
import { buildWorldState } from "./graphService.ts";
import { validateWorldEngineDoc } from "./validation.ts";
import { decodeWorldEngineDoc } from "./yamlCodec.ts";

export function parseWorldEngineEntries(
  entries: SourceLoreEntry[],
): { entries: ParsedWorldEngineEntry[]; warnings: WorldEngineWarning[] } {
  const parsedEntries: ParsedWorldEngineEntry[] = [];
  const warnings: WorldEngineWarning[] = [];

  for (const entry of entries) {
    const blockCount = countWorldEngineBlocks(entry.content);
    if (blockCount === 0) {
      warnings.push(createMissingBlockWarning(entry));
      continue;
    }

    if (blockCount > 1) {
      warnings.push(createMultipleBlocksWarning(entry));
      continue;
    }

    if (!hasTrailingWorldEngineBlock(entry.content)) {
      warnings.push(createNonTrailingBlockWarning(entry));
      continue;
    }

    const block = extractWorldEngineBlock(entry.content);
    if (!block) {
      warnings.push(createMissingBlockWarning(entry));
      continue;
    }

    const decodeResult = decodeWorldEngineDoc(block.yamlText, entry);
    if (!decodeResult.doc) {
      warnings.push(
        decodeResult.warning ?? {
          code: "yaml-parse-failed",
          entryId: entry.entryId,
          message: `Entry ${entry.entryId} could not be decoded as WorldEngine YAML.`,
        },
      );
      continue;
    }

    const validationResult = validateWorldEngineDoc(decodeResult.doc);
    if (!validationResult.valid) {
      warnings.push(
        validationResult.warning ?? {
          code: "invalid-doc",
          entryId: entry.entryId,
          message: `Entry ${entry.entryId} contains an invalid WorldEngine document.`,
        },
      );
      continue;
    }

    parsedEntries.push(createParsedEntry(entry, block, decodeResult.doc));
  }

  return { entries: parsedEntries, warnings };
}

export function loadWorldState(entries: SourceLoreEntry[]): LoadWorldStateResult {
  const parseResult = parseWorldEngineEntries(entries);
  const buildResult = buildWorldState(parseResult.entries, parseResult.warnings);

  return {
    entries: parseResult.entries,
    worldState: buildResult.worldState,
    warnings: buildResult.worldState.warnings,
  };
}
