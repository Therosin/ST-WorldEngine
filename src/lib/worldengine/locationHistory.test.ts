import { assertEquals } from "@std/assert";
import { resolveActiveLocationId } from "./locationHistory.ts";

Deno.test("resolveActiveLocationId prefers loaded current location", () => {
  const activeLocationId = resolveActiveLocationId(
    {
      currentLocationId: "missing",
      previousLocationId: "square",
    },
    "square",
  );

  assertEquals(activeLocationId, "square");
});

Deno.test("resolveActiveLocationId falls back to chat current location", () => {
  const activeLocationId = resolveActiveLocationId(
    {
      currentLocationId: "gate",
      previousLocationId: "square",
    },
    undefined,
  );

  assertEquals(activeLocationId, "gate");
});

Deno.test("resolveActiveLocationId falls back to chat previous location", () => {
  const activeLocationId = resolveActiveLocationId(
    {
      previousLocationId: "square",
    },
    undefined,
  );

  assertEquals(activeLocationId, "square");
});

Deno.test("resolveActiveLocationId returns undefined when no location is available", () => {
  const activeLocationId = resolveActiveLocationId({}, undefined);

  assertEquals(activeLocationId, undefined);
});
