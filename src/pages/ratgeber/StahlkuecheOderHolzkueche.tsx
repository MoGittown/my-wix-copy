import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import FaqAccordion, { faqJsonLd, type FaqItem } from "@/components/FaqAccordion";
import ComparisonTable from "@/components/ComparisonTable";
import RatgeberLocalNote from "@/components/RatgeberLocalNote";
import { getRatgeberArticle } from "@/data/ratgeber";

const article = getRatgeberArticle("stahlkueche-oder-holzkueche-gewerbe")!;

const faqs: FaqItem[] = [
  {
    q: "Was meint man mit Holzküche im Gewerbe?",
    a: "Meist Küchen mit Fronten und Korpussen aus Holzwerkstoffen (Melamin, Lack, Furnier) — nicht zwangsläufig Massivholz. Im Objekt stehen sie Edelstahl-/Stahlküchen gegenüber.",
  },
  {
    q: "Ist eine Stahlküche immer hygienischer?",
    a: "Edelstahl ist glatt, hitze- und feuchtigkeitsbeständig und lässt sich mit üblichen Desinfektionsmitteln reinigen. Entscheidend sind zusätzlich fugenarme Übergänge, korrekte Montage und die Reinigungsroutine — nicht nur das Material.",
  },
  {
    q: "Kann man Stahl und Holz kombinieren?",
    a: "Ja. Häufig sind Arbeitszonen in Edelstahl und Sicht- oder Lounge-Bereiche mit Holzwerkstoff-Fronten — vor allem in Coworking und Business Clubs.",
  },
  {
    q: "Für wen lohnt sich eher eine Holzküche im Objekt?",
    a: "Wenn die Nutzung eher Büro-/Teeküchen-Niveau hat, Optik und Wärme wichtiger sind als maximale Beanspruchung, und kein gastronomischer Dauerbetrieb geplant ist.",
  },
];

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: article.h1,
  description: article.description,
  url: `https://vollmer-objektmoebel.com${article.path}`,
  isPartOf: { "@type": "WebSite", name: "Vollmer Objektmöbel", url: "https://vollmer-objektmoebel.com/" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://vollmer-objektmoebel.com/" },
    { "@type": "ListItem", position: 2, name: "Ratgeber", item: "https://vollmer-objektmoebel.com/ratgeber" },
    {
      "@type": "ListItem",
      position: 3,
      name: article.h1,
      item: `https://vollmer-objektmoebel.com${article.path}`,
    },
  ],
};

const StahlkuecheOderHolzkueche = () => {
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
            <span aria-hidden>›</span> <span className="text-foreground">Stahlküche oder Holzküche</span>
          </nav>

          <h1 className="font-display text-3xl md:text-5xl text-foreground mb-4">{article.h1}</h1>
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mb-10 border-l-4 border-primary pl-4">
            Kurz: Für Kantinen, Gastronomie und stark beanspruchte Objektküchen ist Edelstahl/Stahl oft die
            robustere und hygienischere Wahl. Für Büro-Teeküchen und repräsentative Bereiche reichen häufig
            Holzwerkstoff-Küchen — oder eine Kombination aus beiden.
          </p>

          <ComparisonTable
            caption="Vergleich Stahlküche und Holzküche im Gewerbe"
            headers={["Stahl- / Edelstahlküche", "Holzküche (Holzwerkstoff)"]}
            rows={[
              {
                criterion: "Kostenniveau",
                cells: ["€€–€€€ (eher höher)", "€–€€ (breite Spanne)"],
              },
              {
                criterion: "Haltbarkeit",
                cells: [
                  "Sehr hoch bei intensiver Nutzung",
                  "Gut bei normaler Büronutzung; Fronten können bei Dauerfeuchte/Stößen früher altern",
                ],
              },
              {
                criterion: "Hygiene / Reinigung",
                cells: [
                  "Sehr gut: glatt, hitze-/feuchtigkeitsbeständig, desinfektionsmitteltauglich",
                  "Gut bei geschlossenen Oberflächen; Kanten und Fugen brauchen sorgfältige Pflege",
                ],
              },
              {
                criterion: "Optik",
                cells: [
                  "Technisch, klar, oft industrial; auch gebürstet/matt möglich",
                  "Wärmer, wohnlicher, viele Dekore und Farben",
                ],
              },
              {
                criterion: "Flexibilität",
                cells: [
                  "Module und Sondermaße über Partner; Umbauten aufwendiger",
                  "Große Auswahl an Systemen und Fronten; Anpassungen oft einfacher",
                ],
              },
              {
                criterion: "Vorteile",
                cells: [
                  "Langlebig, hygienisch, geeignet für hohe Frequenz",
                  "Günstigeres Einstiegsniveau, wohnliche Atmosphäre, Designvielfalt",
                ],
              },
              {
                criterion: "Nachteile",
                cells: [
                  "Höheres Kostenniveau, kältere Anmutung ohne Materialmix",
                  "Weniger ideal bei gastronomischer Dauerbelastung und aggressiver Reinigung",
                ],
              },
            ]}
          />

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Wann spricht viel für Stahl?
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Wenn viele Personen täglich kochen, spülen und reinigen — etwa in Betriebskantinen, großen
            Coworking-Küchen oder gastronomischen Nebenbereichen. Edelstahl verträgt Hitze, Feuchtigkeit und
            übliche Reinigungsmittel besser als viele lackierte oder folierte Fronten.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Wann reicht eine Holzküche?
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            In vielen Büros und Praxen dient die Küche vor allem Kaffee, Spüle und Kühlschrank — oft ohne Herd.
            Dort zählen Optik, Stauraum und einfache Bedienung stärker als maximale Materialhärte. Holzwerkstoff
            mit robuster Arbeitsplatte ist dann häufig ausreichend.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Fazit: für wen passt was — und für wen nicht
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            <strong className="text-foreground">Stahl/Edelstahl</strong> passt, wenn Hygiene und
            Beanspruchung Priorität haben und das Budget das höhere Niveau trägt. Weniger sinnvoll, wenn Sie
            vor allem eine warme Lounge-Atmosphäre wollen und die Nutzung eher leicht ist.
          </p>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            <strong className="text-foreground">Holzküche (Holzwerkstoff)</strong> passt bei typischer
            Büro-/Teeküchennutzung und wenn Design und Kostenlage im Vordergrund stehen. Weniger geeignet als
            alleinige Lösung in stark gastronomisch genutzten Bereichen.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-6">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />

          <RatgeberLocalNote serviceLabel="Stahlküchen" serviceTo="/stahlkuechen" />

          <p className="font-serif text-sm text-muted-foreground mt-6">
            Weitere Vergleiche:{" "}
            <Link to="/ratgeber" className="text-primary hover:underline">
              Ratgeber-Übersicht
            </Link>
            {" · "}
            <Link to="/teekueche-buero" className="text-primary hover:underline">
              Teeküche &amp; Büroküche
            </Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
};

export default StahlkuecheOderHolzkueche;
