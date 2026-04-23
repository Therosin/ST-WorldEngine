import type {
  LoadWorldStateResult,
  WorldEngineDoc,
  WorldEngineLocationDoc,
  WorldGraphDoc,
} from "../../interfaces/WorldEngine.ts";
import { loadWorldState } from "../worldengine/loadWorldState.ts";
import {
  hasWorldEngineGraphDocument,
  isValidWorldEngineDatasourceName,
  normalizeWorldInfoEntries,
} from "../worldengine/datasource.ts";
import { encodeWorldEngineDoc } from "../worldengine/yamlCodec.ts";
import {
  type ExtractedWorldEngineBlock,
  serializeWorldEngineBlock,
  extractWorldEngineBlock,
} from "../worldengine/blockParser.ts";
import { decodeWorldEngineDoc } from "../worldengine/yamlCodec.ts";
import { pruneWorldGraphForDeletedLocation } from "../worldengine/graphService.ts";
import { validateWorldEngineDoc } from "../worldengine/validation.ts";
import {
  getSelectedWorldEngineBookName,
  getWorldEngineChatState,
} from "./worldEngineChatMetadata.ts";

export interface WorldEngineDatasourceResult {
  selectedBookName: string | null;
  invalidReason?: string;
  loadResult?: LoadWorldStateResult;
}

function applyChatCurrentLocationId(loadResult: LoadWorldStateResult): LoadWorldStateResult {
  const chatState = getWorldEngineChatState();
  const preferredLocationId = chatState.currentLocationId && loadResult.worldState.locationsById[chatState.currentLocationId]
    ? chatState.currentLocationId
    : chatState.previousLocationId && loadResult.worldState.locationsById[chatState.previousLocationId]
    ? chatState.previousLocationId
    : undefined;

  if (!preferredLocationId) {
    return loadResult;
  }

  return {
    ...loadResult,
    worldState: {
      ...loadResult.worldState,
      currentLocationId: preferredLocationId,
    },
  };
}

function getContext() {
  return SillyTavern.getContext();
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cloneWorldInfoBook<T>(value: T): T {
  return structuredClone(value);
}

function getWorldEngineDocFromEntry(
  entry: Record<string, unknown>,
): { block: ExtractedWorldEngineBlock; doc: WorldEngineDoc } | null {
  const content = typeof entry.content === "string" ? entry.content : "";
  const block = extractWorldEngineBlock(content);
  if (!block) {
    return null;
  }

  const decodeResult = decodeWorldEngineDoc(block.yamlText);
  if (!decodeResult.doc) {
    return null;
  }

  const validationResult = validateWorldEngineDoc(decodeResult.doc);
  if (!validationResult.valid) {
    return null;
  }

  return {
    block,
    doc: decodeResult.doc,
  };
}

export async function loadWorldInfoBookByName(name: string): Promise<unknown | null> {
  try {
    return await getContext().loadWorldInfo(name);
  } catch {
    return null;
  }
}

async function saveWorldInfoBookByName(name: string, data: unknown): Promise<boolean> {
  try {
    await getContext().saveWorldInfo(name, data, true);
    return true;
  } catch {
    return false;
  }
}

function getNextWorldInfoEntryUid(entries: Record<string, unknown>): number {
  const usedIds = Object.values(entries)
    .filter(isPlainObject)
    .map((entry) => {
      if (typeof entry.uid === "number") {
        return entry.uid;
      }

      if (typeof entry.id === "number") {
        return entry.id;
      }

      return -1;
    });

  return Math.max(-1, ...usedIds) + 1;
}

function createWorldInfoEntryTemplate(uid: number, comment: string, content: string) {
  return {
    uid,
    key: [],
    keysecondary: [],
    comment,
    content,
    constant: false,
    vectorized: false,
    selective: true,
    selectiveLogic: 0,
    addMemo: false,
    order: 100,
    position: 0,
    disable: false,
    ignoreBudget: false,
    excludeRecursion: false,
    preventRecursion: false,
    matchPersonaDescription: false,
    matchCharacterDescription: false,
    matchCharacterPersonality: false,
    matchCharacterDepthPrompt: false,
    matchScenario: false,
    matchCreatorNotes: false,
    delayUntilRecursion: 0,
    probability: 100,
    useProbability: true,
    depth: 4,
    outletName: "",
    group: "",
    groupOverride: false,
    groupWeight: 100,
    scanDepth: null,
    caseSensitive: null,
    matchWholeWords: null,
    useGroupScoring: null,
    automationId: "",
    role: 0,
    sticky: null,
    cooldown: null,
    delay: null,
    triggers: [],
    displayIndex: uid,
  };
}

async function bootstrapMissingGraphDocument(
  bookName: string,
  loadedBook: unknown,
  entries: ReturnType<typeof normalizeWorldInfoEntries>,
): Promise<unknown | null> {
  if (!isPlainObject(loadedBook) || !isPlainObject(loadedBook.entries)) {
    return null;
  }

  const editableBook = cloneWorldInfoBook(loadedBook);
  if (!isPlainObject(editableBook) || !isPlainObject(editableBook.entries)) {
    return null;
  }

  const validLocations = loadWorldState(entries).worldState.locationsById;
  const locationIds = Object.keys(validLocations);
  if (locationIds.length === 0) {
    return null;
  }

  const graphDoc = {
    kind: "graph" as const,
    id: "world-graph" as const,
    title: `${bookName} Graph`,
    start: locationIds[0],
    nodes: Object.fromEntries(
      locationIds.map((locationId) => [
        locationId,
        {
          id: locationId,
          kind: "location" as const,
          connections: {},
        },
      ]),
    ),
  };

  const uid = getNextWorldInfoEntryUid(editableBook.entries);
  editableBook.entries[String(uid)] = createWorldInfoEntryTemplate(
    uid,
    "WorldEngine Graph",
    serializeWorldEngineBlock("", encodeWorldEngineDoc(graphDoc)),
  );

  const saved = await saveWorldInfoBookByName(bookName, editableBook);
  return saved ? editableBook : null;
}

export async function loadSelectedWorldEngineDatasource():
  Promise<WorldEngineDatasourceResult> {
  const selectedBookName = getSelectedWorldEngineBookName();
  if (!selectedBookName) {
    return {
      selectedBookName: null,
      invalidReason: "No WorldEngine datasource is selected for this chat.",
    };
  }

  if (!isValidWorldEngineDatasourceName(selectedBookName)) {
    return {
      selectedBookName,
      invalidReason:
        "The selected datasource is invalid. It must end with '-WorldEngine'.",
    };
  }

  const loadedBook = await loadWorldInfoBookByName(selectedBookName);
  if (!loadedBook) {
    return {
      selectedBookName,
      invalidReason:
        `The datasource '${selectedBookName}' could not be loaded. Run /we-book to choose a valid book.`,
    };
  }

  const entries = normalizeWorldInfoEntries(loadedBook);
  if (entries.length === 0) {
    return {
      selectedBookName,
      invalidReason:
        `The datasource '${selectedBookName}' has no usable World Info entries.`,
    };
  }

  const hasExistingGraphDocument = hasWorldEngineGraphDocument(entries);
  let loadResult = loadWorldState(entries);
  if (!loadResult.worldState.graph && !hasExistingGraphDocument) {
    const bootstrappedBook = await bootstrapMissingGraphDocument(
      selectedBookName,
      loadedBook,
      entries,
    );

    if (bootstrappedBook) {
      const updatedEntries = normalizeWorldInfoEntries(bootstrappedBook);
      loadResult = loadWorldState(updatedEntries);
    }
  }

  if (!loadResult.worldState.graph) {
    return {
      selectedBookName,
      invalidReason: hasExistingGraphDocument
        ? `The datasource '${selectedBookName}' contains a WorldEngine graph document, but it is invalid or unusable.`
        : `The datasource '${selectedBookName}' could not be given a usable WorldEngine graph automatically.`,
    };
  }

  loadResult = applyChatCurrentLocationId(loadResult);

  return {
    selectedBookName,
    loadResult,
  };
}

export async function saveWorldEngineLocation(
  bookName: string,
  doc: WorldEngineLocationDoc,
): Promise<boolean> {
  const loadedBook = await loadWorldInfoBookByName(bookName);
  if (!isPlainObject(loadedBook) || !isPlainObject(loadedBook.entries)) {
    return false;
  }

  const editableBook = cloneWorldInfoBook(loadedBook);
  if (!isPlainObject(editableBook) || !isPlainObject(editableBook.entries)) {
    return false;
  }

  let updated = false;

  for (const entry of Object.values(editableBook.entries).filter(isPlainObject)) {
    const parsedEntry = getWorldEngineDocFromEntry(entry);
    if (!parsedEntry || parsedEntry.doc.kind !== "location") {
      continue;
    }

    if (parsedEntry.doc.id !== doc.id) {
      continue;
    }

    entry.content = serializeWorldEngineBlock(
      parsedEntry.block.prefixText,
      encodeWorldEngineDoc(doc),
    );
    updated = true;
    break;
  }

  if (!updated) {
    const uid = getNextWorldInfoEntryUid(editableBook.entries);
    editableBook.entries[String(uid)] = createWorldInfoEntryTemplate(
      uid,
      doc.title,
      serializeWorldEngineBlock("", encodeWorldEngineDoc(doc)),
    );
  }

  return await saveWorldInfoBookByName(bookName, editableBook);
}

export async function saveWorldEngineGraph(
  bookName: string,
  graphDoc: WorldGraphDoc,
): Promise<boolean> {
  const loadedBook = await loadWorldInfoBookByName(bookName);
  if (!isPlainObject(loadedBook) || !isPlainObject(loadedBook.entries)) {
    return false;
  }

  const editableBook = cloneWorldInfoBook(loadedBook);
  if (!isPlainObject(editableBook) || !isPlainObject(editableBook.entries)) {
    return false;
  }

  for (const entry of Object.values(editableBook.entries).filter(isPlainObject)) {
    const parsedEntry = getWorldEngineDocFromEntry(entry);
    if (!parsedEntry || parsedEntry.doc.kind !== "graph") {
      continue;
    }

    entry.content = serializeWorldEngineBlock(
      parsedEntry.block.prefixText,
      encodeWorldEngineDoc(graphDoc),
    );
    return await saveWorldInfoBookByName(bookName, editableBook);
  }

  return false;
}

export async function deleteWorldEngineLocation(
  bookName: string,
  locationId: string,
  fallbackCurrentLocationId?: string | null,
): Promise<string | null> {
  const loadedBook = await loadWorldInfoBookByName(bookName);
  if (!isPlainObject(loadedBook) || !isPlainObject(loadedBook.entries)) {
    return null;
  }

  const editableBook = cloneWorldInfoBook(loadedBook);
  if (!isPlainObject(editableBook) || !isPlainObject(editableBook.entries)) {
    return null;
  }

  let deletedLocationEntry = false;
  let nextCurrentLocationId: string | null = null;

  for (const [entryKey, entry] of Object.entries(editableBook.entries)) {
    if (!isPlainObject(entry)) {
      continue;
    }

    const parsedEntry = getWorldEngineDocFromEntry(entry);
    if (!parsedEntry) {
      continue;
    }

    if (parsedEntry.doc.kind === "location" && parsedEntry.doc.id === locationId) {
      delete editableBook.entries[entryKey];
      deletedLocationEntry = true;
      continue;
    }

    if (parsedEntry.doc.kind !== "graph") {
      continue;
    }

    const prunedGraph = pruneWorldGraphForDeletedLocation(
      parsedEntry.doc,
      locationId,
      fallbackCurrentLocationId ?? undefined,
    );
    if (!prunedGraph) {
      return null;
    }

    nextCurrentLocationId = prunedGraph.currentLocationId ?? null;
    entry.content = serializeWorldEngineBlock(
      parsedEntry.block.prefixText,
      encodeWorldEngineDoc(prunedGraph),
    );
  }

  if (!deletedLocationEntry) {
    return null;
  }

  const saved = await saveWorldInfoBookByName(bookName, editableBook);
  return saved ? nextCurrentLocationId : null;
}
