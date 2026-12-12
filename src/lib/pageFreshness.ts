import { getPageDates } from "@/data/pageDates";

/** Fügt datePublished / dateModified aus pageDates.ts in ein JSON-LD-Objekt ein. */
export function withFreshness<T extends Record<string, unknown>>(
  path: string,
  schema: T,
  opts: { includePublished?: boolean } = { includePublished: true }
): T & { dateModified?: string; datePublished?: string } {
  const dates = getPageDates(path);
  if (!dates) return schema;
  return {
    ...schema,
    ...(opts.includePublished !== false ? { datePublished: dates.published } : {}),
    dateModified: dates.modified,
  };
}
