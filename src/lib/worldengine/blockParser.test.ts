import {
  assertEquals,
  assertNotEquals,
} from "@std/assert";
import {
  countWorldEngineBlocks,
  extractWorldEngineBlock,
  hasTrailingWorldEngineBlock,
  serializeWorldEngineBlock,
} from "./blockParser.ts";

Deno.test("extractWorldEngineBlock parses a valid trailing block", () => {
  const content = "prefix text\n<WorldEngine>\nkind: location\nid: square\n</WorldEngine>\n";
  const result = extractWorldEngineBlock(content);

  assertEquals(result, {
    prefixText: "prefix text\n",
    yamlText: "kind: location\nid: square",
  });
});

Deno.test("countWorldEngineBlocks detects duplicate blocks", () => {
  const content = "<WorldEngine>\na: 1\n</WorldEngine>\n<WorldEngine>\nb: 2\n</WorldEngine>";
  assertEquals(countWorldEngineBlocks(content), 2);
});

Deno.test("hasTrailingWorldEngineBlock rejects non-trailing blocks", () => {
  const content = "<WorldEngine>\nkind: location\n</WorldEngine>\ntrailing text";
  assertEquals(hasTrailingWorldEngineBlock(content), false);
  assertNotEquals(extractWorldEngineBlock(content), {
    prefixText: "",
    yamlText: "kind: location",
  });
});

Deno.test("serializeWorldEngineBlock preserves prefix text and normalizes output", () => {
  const serialized = serializeWorldEngineBlock("prefix text\n\n", "kind: location\nid: square\n");
  assertEquals(
    serialized,
    "prefix text\n<WorldEngine>\nkind: location\nid: square\n</WorldEngine>\n",
  );
});
