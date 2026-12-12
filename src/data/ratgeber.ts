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
    slug: "heisswasserhahn-oder-wasserkocher-buero",
    path: "/ratgeber/heisswasserhahn-oder-wasserkocher-buero",
    title: "Heißwasserhahn oder Wasserkocher in der Büro-Teeküche? | Vergleich",
    h1: "Teeküche im Büro: Heißwasserhahn (z. B. Quooker) oder Wasserkocher?",
    description:
      "Neutraler Vergleich: Heißwasserhahn (z. B. Quooker) vs. Wasserkocher in der Büro-Teeküche — Kostenlage, Komfort, Sicherheit, Platz, Installation und Teamgröße.",
    teaser:
      "Sofort kochendes Wasser am Hahn — oder flexibler Wasserkocher? Entscheidungshilfe ohne Euro-Preise.",
    relatedService: { label: "Teeküche & Büroküche", to: "/teekueche-buero" },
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
