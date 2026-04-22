import type { SourceLoreEntry } from "../../interfaces/WorldEngine.ts";

export const WORLDENGINE_ENTRY_KEY = "WorldEngine";

export function isWorldEngineCandidate(entry: SourceLoreEntry): boolean {
  return entry.keys.includes(WORLDENGINE_ENTRY_KEY);
}

export function filterWorldEngineCandidates(
  entries: SourceLoreEntry[],
): SourceLoreEntry[] {
  return entries.filter(isWorldEngineCandidate);
}
