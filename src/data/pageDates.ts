/**
 * Zentrale Aktualisierungsdaten für sichtbare „Zuletzt aktualisiert“-Hinweise
 * und passende dateModified / datePublished-Werte im JSON-LD.
 * ISO-Daten (YYYY-MM-DD) hier pflegen — Anzeige formatiert Deutsch.
 */
export type PageDateEntry = {
  /** Inhaltliche Erstveröffentlichung bzw. sinnvolle Publikation */
  published: string;
  /** Letzte inhaltliche Aktualisierung */
  modified: string;
};

/** Key = Pfad ohne Domain, z. B. "/praxiseinrichtung" */
export const pageDates: Record<string, PageDateEntry> = {
  // Leistungen
  "/kuechenstudio-erftstadt": { published: "2024-06-01", modified: "2026-12-12" },
  "/praxiseinrichtung": { published: "2024-06-01", modified: "2026-12-12" },
  "/bueroeinrichtung": { published: "2024-06-01", modified: "2026-12-12" },
  "/objektmoebel": { published: "2024-06-01", modified: "2026-12-12" },
  "/stahlkuechen": { published: "2024-06-01", modified: "2026-12-12" },
  "/projektbegleitung": { published: "2024-06-01", modified: "2026-12-12" },
  // Regionale / Nischen-Landingpages
  "/kuechen-rhein-erft-kreis": { published: "2025-01-15", modified: "2026-12-12" },
  "/kuechenstudio-koeln": { published: "2025-01-15", modified: "2026-12-12" },
  "/kuechenstudio-bonn": { published: "2025-01-15", modified: "2026-12-12" },
  "/kuechenstudio-bruehl": { published: "2025-01-15", modified: "2026-12-12" },
  "/teekueche-buero": { published: "2025-03-01", modified: "2026-12-12" },
  "/praxiseinrichtung-koeln-bonn": { published: "2025-06-01", modified: "2026-12-12" },
  "/bueroeinrichtung-rhein-erft-kreis": { published: "2025-06-01", modified: "2026-12-12" },
  // Unternehmen
  "/unternehmen": { published: "2024-06-01", modified: "2026-12-12" },
  // Ratgeber
  "/ratgeber": { published: "2025-09-01", modified: "2026-12-12" },
  "/ratgeber/heisswasserhahn-oder-wasserkocher-buero": {
    published: "2025-12-01",
    modified: "2026-12-12",
  },
  "/ratgeber/arbeitsplatten-vergleich-praxis-teekueche": {
    published: "2025-12-01",
    modified: "2026-12-12",
  },
  "/ratgeber/praxiseinrichtung-massanfertigung-oder-systemmoebel": {
    published: "2025-12-01",
    modified: "2026-12-12",
  },
  "/ratgeber/teekueche-pantry-oder-einbau": {
    published: "2025-12-01",
    modified: "2026-12-12",
  },
};

export function getPageDates(path: string): PageDateEntry | undefined {
  return pageDates[path];
}

/** Deutsche Anzeige: „12. Dezember 2026“ */
export function formatDateDe(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
