import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import FaqAccordion, { faqJsonLd, type FaqItem } from "@/components/FaqAccordion";
import ComparisonTable from "@/components/ComparisonTable";
import RatgeberLocalNote from "@/components/RatgeberLocalNote";
import LastUpdated from "@/components/LastUpdated";
import { getRatgeberArticle } from "@/data/ratgeber";
import { withFreshness } from "@/lib/pageFreshness";

const article = getRatgeberArticle("teekueche-pantry-oder-einbau")!;

const faqs: FaqItem[] = [
  {
    q: "Braucht eine Teeküche im Büro einen Herd?",
    a: "Häufig nicht. Viele Büro-Teeküchen kommen mit Kühlschrank, Spüle, Geschirrspüler, Mikrowelle und Kaffee-/Heißwasserlösung aus. Ein Kochfeld lohnt vor allem, wenn regelmäßig warm gekocht werden soll.",
  },
  {
    q: "Welche Ausstattung ist in einer kleinen Teeküche üblich?",
    a: "Typisch: Spüle, Kühlschrank, Stauraum, oft Geschirrspüler und Arbeitsfläche. Größe und Geräte hängen von Mitarbeiterzahl und Nutzung ab — von der Mini-Pantry bis zur großen Coworking-Küche.",
  },
  {
    q: "Gibt es Vorschriften für Teeküchen im Büro?",
    a: "Je nach Nutzung, Gebäude und Bundesland können Vorgaben aus Arbeitsstättenrecht, Brandschutz und Hygiene relevant sein (z. B. zu Aufenthaltsqualität, Lüftung oder Elektro). Das ist keine Rechtsberatung — stimmen Sie Details mit Fachplaner, Vermieter oder Arbeitsschutz ab. Wir planen praxisnah und berücksichtigen gängige Anforderungen in der Ausführung.",
  },
  {
    q: "Was ist der Unterschied zwischen Pantry-Modul und Einbau-Teeküche?",
    a: "Ein Pantry-Modul ist eine kompakte, oft vorgefertigte Miniküche. Eine Einbau-Teeküche wird auf Maß in die Raumstruktur geplant — mit passenden Anschlüssen, mehr Stauraum und oft höherer Nutzungsqualität für Teams.",
  },
];

const webPageJsonLd = withFreshness(article.path, {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: article.h1,
  description: article.description,
  url: `https://vollmer-objektmoebel.com${article.path}`,
  isPartOf: { "@type": "WebSite", name: "Vollmer Objektmöbel", url: "https://vollmer-objektmoebel.com/" },
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://vollmer-objektmoebel.com/" },
    { "@type": "ListItem", position: 2, name: "Ratgeber", item: "https://vollmer-objektmoebel.com/ratgeber" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Teeküche: Pantry oder Einbau",
      item: `https://vollmer-objektmoebel.com${article.path}`,
    },
  ],
};

const TeekuechePantryOderEinbau = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={article.title}
        description={article.description}
        path={article.path}
        jsonLd={[webPageJsonLd, breadcrumbJsonLd, faqJsonLd(faqs)]}
      />
      <SiteHeader />
      <main className="flex-1 pt-20">
        <article className="py-16 px-6 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="font-serif text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{" "}
            <span aria-hidden>›</span>{" "}
            <Link to="/ratgeber" className="hover:text-primary">
              Ratgeber
            </Link>{" "}
            <span aria-hidden>›</span> <span className="text-foreground">Pantry oder Einbau</span>
          </nav>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            {article.h1}
          </h1>
          <LastUpdated path={article.path} className="mb-6" />
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mb-6 border-l-4 border-primary pl-4">
            Kurz: Ein Pantry- oder Miniküchen-Modul eignet sich für kleine Teams, enge Nischen und schnelle
            Ausstattung. Eine individuelle Einbau-Teeküche lohnt sich, wenn viele Personen parallel nutzen,
            Stauraum und Arbeitsfläche fehlen oder die Küche zum Treffpunkt des Büros werden soll.
          </p>
          <p className="font-serif text-base md:text-lg text-foreground leading-relaxed mb-10">
            <Link to="/teekueche-buero" className="text-primary hover:underline font-medium">
              Teeküche fürs Büro planen und montieren lassen
            </Link>
          </p>

          <ComparisonTable
            caption="Vergleich Pantry-Modul und Einbau-Teeküche"
            headers={["Miniküche / Pantry-Modul", "Individuelle Einbau-Teeküche"]}
            rows={[
              {
                criterion: "Investition (relativ)",
                cells: ["Eher niedriger bis mittel", "Eher mittel bis höher"],
              },
              {
                criterion: "Haltbarkeit",
                cells: [
                  "Ausreichend bei leichter bis mittlerer Nutzung",
                  "Auf Objektnutzung auslegbar (Beschläge, Platten, Geräte)",
                ],
              },
              {
                criterion: "Hygiene / Reinigung",
                cells: [
                  "Abhängig vom Modul; oft kompakte, geschlossene Flächen",
                  "Materialien und Fugen gezielt planbar",
                ],
              },
              {
                criterion: "Optik",
                cells: ["Funktional, kompakt", "In Architektur und CI integrierbar"],
              },
              {
                criterion: "Flexibilität",
                cells: [
                  "Schnell aufstellbar; begrenzte Maße",
                  "Grundriss, Anschlüsse und Geräte frei planbar",
                ],
              },
              {
                criterion: "Typische Ausstattung",
                cells: [
                  "Kühlschrank, oft Spüle; Herd selten nötig",
                  "Spüle, Kühlung, Geschirrspüler, Heißwasser, ggf. mehr Arbeitsfläche — Herd optional",
                ],
              },
              {
                criterion: "Vorteile",
                cells: [
                  "Günstigeres Niveau, geringer Platzbedarf, kurze Umsetzung",
                  "Mehr Kapazität, bessere Ergonomie für Teams, langlebige Materialien",
                ],
              },
              {
                criterion: "Nachteile",
                cells: [
                  "Eng bei Stoßzeiten; wenig Stauraum",
                  "Höhere Investition; Planung und Montage brauchen Vorlauf",
                ],
              },
            ]}
          />

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Klein, ohne Herd — und trotzdem sinnvoll?
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Autocomplete und Praxis zeigen denselben Bedarf: „Teeküche büro klein“, „mit Kühlschrank“, „ohne
            Herd“. Für viele Büros reicht genau das. Entscheidend ist, ob in der Pause zwei oder zwanzig
            Personen gleichzeitig an Spüle und Kaffeemaschine stehen — dann fehlen bei reinen Minimodulen oft
            Fläche und Durchgang.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Fazit: für wen passt was — und für wen nicht
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            <strong className="text-foreground">Pantry-Modul</strong> passt für Home-Office-Ecken, kleine Teams
            und Übergangslösungen. Nicht ideal als alleinige Küche in großen Open Spaces oder Coworking mit
            hoher Frequenz.
          </p>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            <strong className="text-foreground">Einbau-Teeküche</strong> passt, wenn die Küche sozialer und
            funktionaler Mittelpunkt ist. Überdimensioniert, wenn nur selten Kaffee geholt wird und der Platz
            anderweitig fehlt.
          </p>


          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Weiterführende Informationen
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Für den Wasseranschluss und die Trinkwasserinstallation gelten die allgemein anerkannten Regeln der Technik;
            Orientierung bietet u. a. das{" "}
            <a
              href="https://www.umweltbundesamt.de/themen/wasser/trinkwasser"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Umweltbundesamt zum Thema Trinkwasser
            </a>
            . Konkrete Anschlussdetails plant die Fachfirma vor Ort.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-6">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />

          <RatgeberLocalNote
            serviceLabel="Teeküche & Büroküche"
            serviceTo="/teekueche-buero"
            extraLinks={[
              { label: "Büroeinrichtung Rhein-Erft-Kreis", to: "/bueroeinrichtung-rhein-erft-kreis" },
              { label: "Heißwasserhahn oder Wasserkocher", to: "/ratgeber/heisswasserhahn-oder-wasserkocher-buero" },
            ]}
          />

          <p className="font-serif text-sm text-muted-foreground mt-6">
            Siehe auch:{" "}
            <Link to="/bueroeinrichtung" className="text-primary hover:underline">
              Büroeinrichtung
            </Link>
            {" · "}
            <Link
              to="/ratgeber/arbeitsplatten-vergleich-praxis-teekueche"
              className="text-primary hover:underline"
            >
              Arbeitsplatten-Vergleich
            </Link>
            {" · "}
            <Link to="/ratgeber" className="text-primary hover:underline">
              Ratgeber
            </Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
};

export default TeekuechePantryOderEinbau;
