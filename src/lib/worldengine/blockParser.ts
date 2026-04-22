import type {
  ParsedWorldEngineEntry,
  SourceLoreEntry,
  WorldEngineWarning,
} from "../../interfaces/WorldEngine.ts";

const WORLDENGINE_BLOCK_REGEX =
  /^(?<prefix>[\s\S]*?)<WorldEngine>\s*(?<yaml>[\s\S]*?)\s*<\/WorldEngine>\s*$/;
const WORLDENGINE_BLOCK_COUNT_REGEX = /<WorldEngine>[\s\S]*?<\/WorldEngine>/g;

export interface ExtractedWorldEngineBlock {
  prefixText: string;
  yamlText: string;
}

export function extractWorldEngineBlock(
  content: string,
): ExtractedWorldEngineBlock | null {
  const match = content.match(WORLDENGINE_BLOCK_REGEX);
  if (!match?.groups) {
    return null;
  }

  return {
    prefixText: match.groups.prefix ?? "",
    yamlText: match.groups.yaml ?? "",
  };
}

export function countWorldEngineBlocks(content: string): number {
  return content.match(WORLDENGINE_BLOCK_COUNT_REGEX)?.length ?? 0;
}

export function hasTrailingWorldEngineBlock(content: string): boolean {
  return WORLDENGINE_BLOCK_REGEX.test(content);
}

export function createMissingBlockWarning(
  entry: SourceLoreEntry,
): WorldEngineWarning {
  return {
    code: "missing-block",
    entryId: entry.entryId,
    message: `Entry ${entry.entryId} is marked for WorldEngine but has no valid trailing block.`,
  };
}

export function createMultipleBlocksWarning(
  entry: SourceLoreEntry,
): WorldEngineWarning {
  return {
    code: "multiple-blocks",
    entryId: entry.entryId,
    message: `Entry ${entry.entryId} has multiple WorldEngine blocks and was skipped.`,
  };
}

export function createNonTrailingBlockWarning(
  entry: SourceLoreEntry,
): WorldEngineWarning {
  return {
    code: "non-trailing-block",
    entryId: entry.entryId,
    message: `Entry ${entry.entryId} has a WorldEngine block, but it is not the final meaningful content.`,
  };
}

export function createParsedEntry(
  source: SourceLoreEntry,
  block: ExtractedWorldEngineBlock,
  doc: ParsedWorldEngineEntry["doc"],
): ParsedWorldEngineEntry {
  return {
    source,
    prefixText: block.prefixText,
    yamlText: block.yamlText,
    doc,
  };
}

export function serializeWorldEngineBlock(
  prefixText: string,
  yamlText: string,
): string {
  const normalizedPrefix = prefixText.trimEnd();
  const prefix = normalizedPrefix ? `${normalizedPrefix}\n` : "";
  return `${prefix}<WorldEngine>\n${yamlText.trim()}\n</WorldEngine>\n`;
}
