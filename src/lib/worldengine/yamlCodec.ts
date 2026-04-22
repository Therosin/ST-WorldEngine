import { parse, stringify } from "@std/yaml";
import type {
  SourceLoreEntry,
  WorldEngineDoc,
  WorldEngineWarning,
} from "../../interfaces/WorldEngine.ts";

export interface DecodeWorldEngineDocResult {
  doc?: WorldEngineDoc;
  warning?: WorldEngineWarning;
}

function createYamlParseWarning(
  message: string,
  entry?: SourceLoreEntry,
): WorldEngineWarning {
  return {
    code: "yaml-parse-failed",
    entryId: entry?.entryId,
    message,
  };
}

export function decodeWorldEngineDoc(
  yamlText: string,
  entry?: SourceLoreEntry,
): DecodeWorldEngineDocResult {
  try {
    const parsed = parse(yamlText);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {
        warning: createYamlParseWarning(
          "WorldEngine YAML must decode to an object document.",
          entry,
        ),
      };
    }

    return {
      doc: parsed as WorldEngineDoc,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      warning: createYamlParseWarning(
        `Failed to parse WorldEngine YAML: ${message}`,
        entry,
      ),
    };
  }
}

export function encodeWorldEngineDoc(doc: WorldEngineDoc): string {
  return stringify(doc).trim();
}
