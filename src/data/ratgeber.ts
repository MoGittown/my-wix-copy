export interface RatgeberArticle {
  slug: string;
  path: string;
  title: string;
  h1: string;
  description: string;
  teaser: string;
  relatedService: { label: string; to: string };
}

export const ratgeberArticles: RatgeberArticle[] = [
  {
    slug: "stahlkueche-oder-holzkueche-gewerbe",
    path: "/ratgeber/stahlkueche-oder-holzkueche-gewerbe",
    title: "Stahlküche oder Holzküche im Gewerbe? Vergleich | Vollmer",
    h1: "Stahlküche oder Holzküche im Gewerbe?",
    description:
      "Neutraler Vergleich: Stahl-/Edelstahlküche vs. Holzküche (Holzwerkstoff) im Gewerbe — Hygiene, Haltbarkeit, Optik, Flexibilität und für wen was passt.",
    teaser:
      "Wann Edelstahl im Objekt sinnvoll ist — und wann eine klassische Holzküche (Holzwerkstoff-Fronten) ausreicht.",
    relatedService: { label: "Stahlküchen", to: "/stahlkuechen" },
  },
  {
    slug: "arbeitsplatten-vergleich-praxis-teekueche",
    path: "/ratgeber/arbeitsplatten-vergleich-praxis-teekueche",
    title: "Arbeitsplatten im Vergleich: HPL, Mineralwerkstoff, Quarz, Edelstahl",
    h1: "Arbeitsplatte für Praxis & Teeküche: Schichtstoff (HPL), Mineralwerkstoff, Quarzkomposit, Edelstahl im Vergleich",
    description:
      "Vergleich von Arbeitsplatten für Praxis und Teeküche: HPL/Schichtstoff, Mineralwerkstoff, Quarzkomposit und Edelstahl — Kostenlage, Hygiene, Haltbarkeit.",
    teaser:
      "Welche Platte für Behandlungsraum, Schwesternküche oder Büro-Teeküche — ohne Euro-Preise, mit klaren Vor- und Nachteilen.",
    relatedService: { label: "Praxiseinrichtung", to: "/praxiseinrichtung" },
  },
  {
    slug: "praxiseinrichtung-massanfertigung-oder-systemmoebel",
    path: "/ratgeber/praxiseinrichtung-massanfertigung-oder-systemmoebel",
    title: "Praxiseinrichtung: Maßanfertigung oder Systemmöbel? | Vergleich",
    h1: "Praxiseinrichtung: Maßanfertigung oder Systemmöbel?",
    description:
      "Maßgefertigte Praxismöbel oder Systemmöbel? Neutraler Vergleich zu Kostenlage, Flexibilität, Hygiene, Lieferzeit und Einsatzbereich.",
    teaser:
      "Wann Systemmöbel reichen — und wann Maßanfertigung für Empfang, Wartezone oder Behandlungsraum sinnvoller ist.",
    relatedService: { label: "Praxiseinrichtung", to: "/praxiseinrichtung" },
  },
  {
    slug: "teekueche-pantry-oder-einbau",
    path: "/ratgeber/teekueche-pantry-oder-einbau",
    title: "Teeküche Büro: Pantry-Modul oder Einbau-Teeküche? | Vergleich",
    h1: "Teeküche im Büro: Miniküche/Pantry-Modul oder individuelle Einbau-Teeküche?",
    description:
      "Pantry-Modul vs. individuelle Einbau-Teeküche im Büro: Größe, Ausstattung (Kühlschrank, Spüle, ohne Herd), Flexibilität und für wen was passt.",
    teaser:
      "Kleine Pantry oder fest eingebaute Teeküche — Entscheidungshilfe für Büros und Coworking.",
    relatedService: { label: "Teeküche & Büroküche", to: "/teekueche-buero" },
  },
];

export const getRatgeberArticle = (slug: string) =>
  ratgeberArticles.find((a) => a.slug === slug);
