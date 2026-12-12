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

const article = getRatgeberArticle("praxiseinrichtung-massanfertigung-oder-systemmoebel")!;

const faqs: FaqItem[] = [
  {
    q: "Was sind Systemmöbel in der Praxis?",
    a: "Vorgefertigte Module und Serienprogramme (Schränke, Empfangselemente, Wartezimmer-Sitzgruppen) mit festen Maßen und Varianten. Sie lassen sich kombinieren, aber nicht beliebig an schräge Wände oder Sondergrundrisse anpassen.",
  },
  {
    q: "Wann ist Maßanfertigung nötig?",
    a: "Bei ungewöhnlichen Raumzuschnitten, integrierten Empfangstheken, festen Anschlüssen, Corporate-Design-Anforderungen oder wenn Stauraum und Arbeitsflächen millimetergenau sitzen müssen.",
  },
  {
    q: "Können System und Maß kombiniert werden?",
    a: "Ja. Häufig sind Wartebereich und Standard-Schränke aus dem System, Empfang und Behandlungszeilen hingegen maßgefertigt oder über Partner angepasst.",
  },
  {
    q: "Richtet ihr auch Physiotherapie- und Psychotherapie-Praxen ein?",
    a: "Ja. Neben Arzt- und Zahnarztpraxen planen wir Einrichtungen für Physiotherapie, Ergotherapie, Psychotherapie und ähnliche Fachrichtungen — mit Fokus auf Empfang, Wartezone und funktionsgerechte Arbeitsbereiche. Mehr unter <a href='/praxiseinrichtung'>Praxiseinrichtung</a>.",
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
      name: article.h1,
      item: `https://vollmer-objektmoebel.com${article.path}`,
    },
  ],
};

const PraxiseinrichtungMassOderSystem = () => {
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
            <span aria-hidden>›</span> <span className="text-foreground">Maß oder System</span>
          </nav>

          <h1 className="font-display text-3xl md:text-5xl text-foreground mb-4">{article.h1}</h1>
          <LastUpdated path={article.path} className="mb-6" />
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mb-10 border-l-4 border-primary pl-4">
            Kurz: Systemmöbel sind schneller und oft günstiger, wenn Grundrisse und Abläufe „standardnah“
            sind. Maßanfertigung lohnt sich, wenn Empfang, Laufwege oder Behandlungsplätze exakt zum Raum und
            zur Marke passen müssen — oder beides kombiniert wird.
          </p>

          <ComparisonTable
            caption="Vergleich Maßanfertigung und Systemmöbel in der Praxiseinrichtung"
            headers={["Maßanfertigung", "Systemmöbel"]}
            rows={[
              {
                criterion: "Investition (relativ)",
                cells: ["Eher mittel bis höher", "Eher niedriger bis mittel"],
              },
              {
                criterion: "Haltbarkeit",
                cells: [
                  "Abhängig von Material und Fertigung; oft auf Intensivnutzung ausgelegt",
                  "Serienqualität; stark vom gewählten Programm abhängig",
                ],
              },
              {
                criterion: "Hygiene / Reinigung",
                cells: [
                  "Oberflächen und Fugen gezielt planbar (z. B. Quarz, Edelstahl)",
                  "Gute Programme mit hygienischen Fronten; Sonderdetails begrenzt",
                ],
              },
              {
                criterion: "Optik / Corporate Design",
                cells: [
                  "Hohe Passgenauigkeit zu Farben, Logo, Raumarchitektur",
                  "Auswahl innerhalb der Serie; weniger Unikatcharakter",
                ],
              },
              {
                criterion: "Flexibilität",
                cells: [
                  "Maßgenau an Nischen, Schrägen, Anschlüsse",
                  "Modulraster; Umbauten später oft einfacher nachkaufbar",
                ],
              },
              {
                criterion: "Liefer-/Planungszeit",
                cells: [
                  "Planung und Fertigung brauchen Vorlauf",
                  "Oft kürzere Lieferzeiten bei lagernden Modulen",
                ],
              },
              {
                criterion: "Vorteile",
                cells: [
                  "Passgenau, repräsentativ, ablauforientiert",
                  "Planungssicherheit, Austauschbarkeit, oft günstigeres Niveau",
                ],
              },
              {
                criterion: "Nachteile",
                cells: [
                  "Höhere Investition, längere Vorlaufzeit",
                  "Grenzen bei Sondermaßen und integrierten Theken",
                ],
              },
            ]}
          />

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Empfang, Wartezone, Behandlungsraum
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Der Empfang ist oft der Ort für Maßarbeit: Sichtachsen, Barrierefreiheit, Technik und Stauraum
            treffen aufeinander. Wartezimmer-Sitzgruppen lassen sich häufig gut aus Systemen wählen.
            Behandlungs- und Therapiebereiche brauchen vor allem funktionalen Stauraum und leicht zu reinigende
            Arbeitsflächen — hier entscheiden Hygiene und Arbeitsablauf mehr als die Frage „Marke System ja/nein“.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Fazit: für wen passt was — und für wen nicht
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            <strong className="text-foreground">Systemmöbel</strong> passen, wenn Zeit und Budget eng sind und
            der Grundriss Modulmaße verträgt. Weniger geeignet, wenn die Theke das Gesicht der Praxis tragen
            soll oder Wände/Anschlüsse Sonderlösungen erzwingen.
          </p>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            <strong className="text-foreground">Maßanfertigung</strong> passt bei Neubau, Umbau mit
            Sonderzuschnitten und klaren CI-Anforderungen. Weniger nötig, wenn Sie vor allem Standardschränke
            und Sitzmöbel tauschen und der Empfang bereits steht.
          </p>


          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Weiterführende Informationen
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Zu Hygiene und Arbeitsschutz in medizinischen Einrichtungen gibt die{" "}
            <a
              href="https://www.baua.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Bundesanstalt für Arbeitsschutz und Arbeitsmedizin (BAuA)
            </a>{" "}
            allgemeine Orientierung. Anforderungen an Oberflächen und Reinigung klären Sie mit Ihrem Hygieneplan und
            den Herstellervorgaben.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-6">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />

          <RatgeberLocalNote
            serviceLabel="Praxiseinrichtung"
            serviceTo="/praxiseinrichtung"
            extraLinks={[
              { label: "Praxiseinrichtung Köln, Bonn & Erftstadt", to: "/praxiseinrichtung-koeln-bonn" },
              { label: "Arbeitsplatten im Vergleich", to: "/ratgeber/arbeitsplatten-vergleich-praxis-teekueche" },
            ]}
          />

          <p className="font-serif text-sm text-muted-foreground mt-6">
            Regional:{" "}
            <Link to="/praxiseinrichtung-koeln-bonn" className="text-primary hover:underline">
              Praxiseinrichtung Köln &amp; Bonn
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

export default PraxiseinrichtungMassOderSystem;
