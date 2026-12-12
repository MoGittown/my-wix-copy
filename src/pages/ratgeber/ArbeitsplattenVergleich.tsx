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

const article = getRatgeberArticle("arbeitsplatten-vergleich-praxis-teekueche")!;

const faqs: FaqItem[] = [
  {
    q: "Was ist HPL bzw. Schichtstoff?",
    a: "Hochdruck-Schichtstoff (HPL) ist eine mehrlagige, harzgebundene Platte mit widerstandsfähiger Oberfläche — häufig als Nachbau-Arbeitsplatte oder als Belag auf Trägermaterial. Sie gilt als robust und relativ günstig.",
  },
  {
    q: "Mineralwerkstoff oder Quarzkomposit — wo liegt der Unterschied?",
    a: "Mineralwerkstoff (z. B. Acryl-Solid-Surface) lässt sich oft fugenarm verkleben und nachschleifen. Quarzkomposit besteht aus Quarzanteilen in Harzbindung, ist sehr hart und kratzfest, aber weniger „nahtlos“ reparierbar als manche Mineralwerkstoffe.",
  },
  {
    q: "Welche Platte eignet sich für Behandlungsräume?",
    a: "Häufig werden fugenarme, desinfektionsmittelbeständige Oberflächen gewählt — typischerweise Quarzkomposit, geeignete Mineralwerkstoffe oder Edelstahl. Die konkrete Auswahl hängt von Reinigungsplan und Belastung ab.",
  },
  {
    q: "Reicht HPL für eine Büro-Teeküche?",
    a: "Für viele Teeküchen mit Kaffee, Spüle und Kühlschrank ist hochwertiges HPL eine sinnvolle, sparsame Wahl. Bei sehr hoher Frequenz oder starker Hitze/Feuchtigkeit lohnt der Blick auf Quarz, Mineralwerkstoff oder Edelstahl.",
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
      name: "Arbeitsplatten im Vergleich",
      item: `https://vollmer-objektmoebel.com${article.path}`,
    },
  ],
};

const ArbeitsplattenVergleich = () => {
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
            <span aria-hidden>›</span> <span className="text-foreground">Arbeitsplatten</span>
          </nav>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">{article.h1}</h1>
          <LastUpdated path={article.path} className="mb-6" />
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mb-10 border-l-4 border-primary pl-4">
            Kurz: HPL eignet sich oft für Teeküchen mit mittlerer Belastung und schmalerem Budget.
            Mineralwerkstoff und Quarzkomposit bieten fugenarme bzw. sehr harte Oberflächen für Praxis und
            intensive Büronutzung. Edelstahl ist die hygienische, technische Option für Nass- und
            Arbeitszonen mit hoher Beanspruchung.
          </p>

          <ComparisonTable
            caption="Vergleich Arbeitsplatten für Praxis und Teeküche"
            headers={["HPL / Schichtstoff", "Mineralwerkstoff", "Quarzkomposit", "Edelstahl"]}
            rows={[
              {
                criterion: "Investition (relativ)",
                cells: ["Eher niedriger bis mittel", "Eher mittel bis höher", "Eher mittel bis höher", "Eher mittel bis höher"],
              },
              {
                criterion: "Haltbarkeit",
                cells: [
                  "Gut bei sachgemäßer Nutzung",
                  "Gut; oft nachschleif-/reparierbar",
                  "Sehr hoch (Härte)",
                  "Sehr hoch",
                ],
              },
              {
                criterion: "Hygiene / Reinigung",
                cells: [
                  "Gut bei intakter Oberfläche",
                  "Sehr gut bei fugenarmer Ausführung",
                  "Sehr gut; dichte Oberfläche",
                  "Sehr gut; klassisch in Nasszonen",
                ],
              },
              {
                criterion: "Optik",
                cells: [
                  "Viele Dekore (Holz, Uni, Steinoptik)",
                  "Meist ruhige Unis, nahtlose Optik",
                  "Steinoptik / Unis, oft mit Maserung",
                  "Technisch, metallisch",
                ],
              },
              {
                criterion: "Flexibilität",
                cells: [
                  "Viele Zuschnitte, breite Verfügbarkeit",
                  "Sonderformen und integrierte Spülen möglich",
                  "Zuschnitt nach Maß; schwere Platten",
                  "Schweiß-/Sonderlösungen über Partner",
                ],
              },
              {
                criterion: "Vorteile",
                cells: [
                  "Preis-Leistung, Auswahl",
                  "Fugenarm, reparierbar",
                  "Kratz- und hitzeunempfindlich (im Alltag)",
                  "Hygiene, Hitze, Feuchte",
                ],
              },
              {
                criterion: "Nachteile",
                cells: [
                  "Weniger „Premium“; Kanten pflegebedürftig",
                  "Höhere Investition; Hitze je nach Typ beachten",
                  "Schwer; Reparaturen schwieriger als bei manchen Mineralwerkstoffen",
                  "Kältere Anmutung; Kratzer können sichtbar bleiben",
                ],
              },
            ]}
          />

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Praxis vs. Teeküche
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            In Behandlungsräumen und an Waschplätzen zählen Desinfizierbarkeit und möglichst wenige Fugen. In
            der Büro-Teeküche reichen oft HPL oder Quarzkomposit — je nachdem, wie intensiv gespült, gestellt und
            gereinigt wird. Edelstahl ist sinnvoll an Spülenzeilen und dort, wo heiße Geräte und Feuchtigkeit
            zusammentreffen.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Fazit: für wen passt was — und für wen nicht
          </h2>
          <ul className="font-serif text-muted-foreground leading-relaxed space-y-3 mb-6 list-disc list-inside">
            <li>
              <strong className="text-foreground">HPL:</strong> Teeküchen und Nebenflächen mit mittlerer
              Nutzung; weniger ideal, wenn maximale Hygiene und Premium-Optik gefordert sind.
            </li>
            <li>
              <strong className="text-foreground">Mineralwerkstoff:</strong> wenn fugenarme Waschtisch- oder
              Arbeitslandschaften wichtig sind; Budget und Hitzeverhalten prüfen.
            </li>
            <li>
              <strong className="text-foreground">Quarzkomposit:</strong> Alltag in Praxis und Büro mit hoher
              mechanischer Belastung; schwer und preislich im mittleren bis oberen Segment.
            </li>
            <li>
              <strong className="text-foreground">Edelstahl:</strong> Nasszonen, Objekt- und
              Intensivnutzung; weniger, wenn eine warme Wohnoptik im Vordergrund steht.
            </li>
          </ul>


          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Weiterführende Informationen
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Grundlagen zu Schichtstoffen (HPL) und Edelstahl sind z. B. in den Wikipedia-Einträgen{" "}
            <a
              href="https://de.wikipedia.org/wiki/Hochdruckschichtstoff"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Hochdruckschichtstoff
            </a>{" "}
            und{" "}
            <a
              href="https://de.wikipedia.org/wiki/Edelstahl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Edelstahl
            </a>{" "}
            zusammengefasst. Herstellerangaben zu Reinigung und Beständigkeit bleiben maßgeblich.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-6">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />

          <RatgeberLocalNote
            serviceLabel="Praxiseinrichtung"
            serviceTo="/praxiseinrichtung"
            extraLinks={[
              { label: "Teeküche & Büroküche", to: "/teekueche-buero" },
              { label: "Stahlküchen", to: "/stahlkuechen" },
            ]}
          />

          <p className="font-serif text-sm text-muted-foreground mt-6">
            Siehe auch:{" "}
            <Link to="/teekueche-buero" className="text-primary hover:underline">
              Teeküche &amp; Büroküche
            </Link>
            {" · "}
            <Link to="/kuechenstudio-erftstadt" className="text-primary hover:underline">
              Küchenstudio Erftstadt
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

export default ArbeitsplattenVergleich;
