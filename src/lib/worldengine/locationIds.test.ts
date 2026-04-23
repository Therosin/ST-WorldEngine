import { assertEquals } from "@std/assert";
import {
  buildUniqueLocationId,
  slugifyLocationId,
} from "./locationIds.ts";

Deno.test("slugifyLocationId derives a stable location slug from title text", () => {
  assertEquals(slugifyLocationId("Summerside Main Street"), "summerside-main-street");
  assertEquals(slugifyLocationId("  The Docks!!! "), "the-docks");
});

Deno.test("buildUniqueLocationId appends a numeric suffix when the slug already exists", () => {
  assertEquals(
    buildUniqueLocationId("summerside-main-street", ["summerside-main-street", "summerside-main-street-2"]),
    "summerside-main-street-3",
  );
});
