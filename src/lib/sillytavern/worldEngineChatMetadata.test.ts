import { assertEquals } from "@std/assert";
import {
  getWorldEngineChatState,
  setCurrentWorldEngineLocationId,
  setSelectedWorldEngineBookName,
} from "./worldEngineChatMetadata.ts";

function createContext() {
  const chatMetadata: Record<string, unknown> = {
    WorldEngine: {
      version: 1,
      datasourceName: "Town-WorldEngine",
      currentLocationId: "square",
      previousLocationId: "gate",
    },
  };

  const saveCalls: number[] = [];

  return {
    chatMetadata,
    updateChatMetadata(metadata: Record<string, unknown>) {
      Object.assign(chatMetadata, metadata);
    },
    saveMetadataDebounced() {
      saveCalls.push(1);
    },
    getCurrentChatId() {
      return "chat-1";
    },
    saveCalls,
  };
}

Deno.test("setCurrentWorldEngineLocationId stores the previous location", () => {
  const originalSillyTavern = globalThis.SillyTavern;
  const context = createContext();
  globalThis.SillyTavern = {
    getContext: () => context,
  } as typeof globalThis.SillyTavern;

  try {
    setCurrentWorldEngineLocationId("gate", "square");

    assertEquals(getWorldEngineChatState(), {
      version: 1,
      datasourceName: "Town-WorldEngine",
      currentLocationId: "gate",
      previousLocationId: "square",
    });
    assertEquals(context.saveCalls.length, 1);
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});

Deno.test("setSelectedWorldEngineBookName clears history when switching datasources", () => {
  const originalSillyTavern = globalThis.SillyTavern;
  const context = createContext();
  globalThis.SillyTavern = {
    getContext: () => context,
  } as typeof globalThis.SillyTavern;

  try {
    setSelectedWorldEngineBookName("Other-WorldEngine");

    assertEquals(getWorldEngineChatState(), {
      version: 1,
      datasourceName: "Other-WorldEngine",
      currentLocationId: undefined,
      previousLocationId: undefined,
    });
  } finally {
    globalThis.SillyTavern = originalSillyTavern;
  }
});
