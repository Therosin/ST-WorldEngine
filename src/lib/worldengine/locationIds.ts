import type { WorldSlug } from "../../interfaces/WorldEngine.ts";

export function slugifyLocationId(title: string): WorldSlug {
  const slug = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return slug || "new-location";
}

export function buildUniqueLocationId(
  preferredId: string,
  existingIds: Iterable<string>,
  currentId?: string,
): WorldSlug {
  const normalizedPreferredId = preferredId.trim() || "new-location";
  const ids = new Set(existingIds);
  if (currentId) {
    ids.delete(currentId);
  }

  if (!ids.has(normalizedPreferredId)) {
    return normalizedPreferredId;
  }

  let counter = 2;
  let nextId = `${normalizedPreferredId}-${counter}`;
  while (ids.has(nextId)) {
    counter += 1;
    nextId = `${normalizedPreferredId}-${counter}`;
  }
  return nextId;
}
