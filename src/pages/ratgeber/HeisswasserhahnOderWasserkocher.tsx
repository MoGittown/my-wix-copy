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

const article = getRatgeberArticle("heisswasserhahn-oder-wasserkocher-buero")!;

const faqs: FaqItem[] = [
  {
    q: "Was ist ein Heißwasserhahn (z. B. Quooker)?",
    a: "Ein Armaturen-System, das kochendes oder heißes Wasser direkt aus dem Hahn liefert — typischerweise mit einem Unterschrank-Boiler am Kaltwasseranschluss und eigener Stromversorgung. Quooker ist ein bekanntes Markenbeispiel; es gibt vergleichbare Systeme anderer Hersteller.",
  },
  {
    q: "Reicht ein Wasserkocher für die Büro-Teeküche?",
    a: "Für kleine Teams und gelegentliche Nutzung oft ja. Bei Stoßzeiten (viele Personen wollen gleichzeitig Tee oder Instant-Getränke) entstehen Wartezeiten und Stau an der Arbeitsfläche.",
  },
  {
    q: "Braucht ein Heißwasserhahn einen Wasseranschluss?",
    a: "Ja. Das Unterschrank-Gerät wird in der Regel an die Kaltwasserleitung angeschlossen und braucht einen geeigneten Stromanschluss sowie Platz und Belüftung im Unterschrank. Das gehört in die Küchenplanung.",
  },
  {
    q: "Wie steht es um Sicherheit und Verbrühschutz?",
    a: "Heißwasserhähne verfügen üblicherweise über Kindersicherung bzw. bewusste Bediensequenzen gegen versehentliches Öffnen. Wasserkocher stehen frei und können umkippen; heißes Wasser bleibt in beiden Fällen Verbrühungsrisiko — Herstellerhinweise und vernünftige Aufstellung beachten.",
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
      name: "Heißwasserhahn oder Wasserkocher",
      item: `https://vollmer-objektmoebel.com${article.path}`,
    },
  ],
};

const HeisswasserhahnOderWasserkocher = () => {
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
            <span aria-hidden>›</span>{" "}
            <span className="text-foreground">Heißwasserhahn oder Wasserkocher</span>
          </nav>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            {article.h1}
          </h1>
          <LastUpdated path={article.path} className="mb-6" />
          <p className="font-serif text-lg md:text-xl text-foreground leading-relaxed mb-10 border-l-4 border-primary pl-4">
            Kurz: Ein Wasserkocher ist günstiger und flexibel aufstellbar — für kleine Teams oft ausreichend. Ein
            Heißwasserhahn (z. B. Quooker und vergleichbare Systeme) liefert sofort kochendes Wasser ohne
            Aufstellfläche auf der Arbeitsplatte, braucht aber Wasser-/Stromanschluss im Unterschrank und liegt
            beim Anschaffungsniveau deutlich höher.
          </p>

          <ComparisonTable
            caption="Vergleich Heißwasserhahn und Wasserkocher in der Büro-Teeküche"
            headers={["Heißwasserhahn (z. B. Quooker)", "Wasserkocher"]}
            rows={[
              {
                criterion: "Anschaffungskosten-Niveau",
                cells: ["€€€ (eher hoch inkl. Installation)", "€–€€ (gerätabhängig, ohne Einbau)"],
              },
              {
                criterion: "Komfort / Zeit",
                cells: [
                  "Kochendes Wasser sofort am Hahn; wenig Wartezeit in Stoßzeiten",
                  "Aufheizen je Füllmenge; bei mehreren Personen oft Warteschlange",
                ],
              },
              {
                criterion: "Sicherheit (allgemein)",
                cells: [
                  "Typisch Kindersicherung / bewusste Bedienung gegen Verbrühen; fest installiert",
                  "Frei stehend: Umkipprisiko; heiße Flächen und Dampf beachten",
                ],
              },
              {
                criterion: "Platzbedarf",
                cells: [
                  "Arbeitsplatte frei; Platz im Unterschrank für Boiler nötig",
                  "Stellfläche auf der Platte oder in der Nische; Kabel zum Strom",
                ],
              },
              {
                criterion: "Installation",
                cells: [
                  "Kaltwasseranschluss, Strom, Unterschrank-Gerät, fachgerechte Montage",
                  "Steckdose reicht; kein Wasseranschluss nötig",
                ],
              },
              {
                criterion: "Wartung / Entkalkung / Filter",
                cells: [
                  "Regelmäßige Entkalkung bzw. Filterwechsel nach Herstellerangabe",
                  "Entkalkung des Kessels; oft einfacher selbst zu erledigen",
                ],
              },
              {
                criterion: "Eignung je Teamgröße",
                cells: [
                  "Mittelgroße bis große Teams, hohe parallele Nutzung",
                  "Kleine Teams, seltene oder zeitlich gestaffelte Nutzung",
                ],
              },
              {
                criterion: "Vorteile",
                cells: [
                  "Schnelligkeit, freie Arbeitsplatte, integrierte Optik",
                  "Günstiges Niveau, mobil, einfacher Austausch",
                ],
              },
              {
                criterion: "Nachteile",
                cells: [
                  "Höheres Kostenniveau, Einbauaufwand, Abhängigkeit von Anschlüssen",
                  "Wartezeit, Stellfläche, unruhiger Ablauf bei Stoßzeiten",
                ],
              },
            ]}
          />

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Installation und Unterschrank
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Heißwasserhähne sind Teil der Teeküchen-Planung: Unterschrank-Maß, Belüftung, Absperrung und
            Elektroanschluss sollten vor der Montage geklärt sein. Ein Wasserkocher lässt sich nachträglich
            überall mit Steckdose aufstellen — ohne Eingriff in die Wasserinstallation.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Teamgröße und Stoßzeiten
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Entscheidend ist oft nicht die Kopfzahl allein, sondern ob viele Personen gleichzeitig heißes Wasser
            brauchen. In Coworking und großen Büros entlastet der Hahn die Theke; in einer kleinen Praxis- oder
            Teamküche kann der Wasserkocher die praktischere Lösung bleiben.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Fazit: für wen passt was — und für wen nicht
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            <strong className="text-foreground">Heißwasserhahn</strong> passt, wenn Komfort und freie
            Arbeitsfläche Priorität haben und Anschlüsse sowie Budget das höhere Niveau tragen. Weniger sinnvoll,
            wenn die Teeküche nur selten genutzt wird oder kein geeigneter Unterschrank-/Wasseranschluss
            vorgesehen ist.
          </p>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            <strong className="text-foreground">Wasserkocher</strong> passt für kleine Teams, Mietflächen mit
            begrenzten Umbauten und als flexible Einstiegslösung. Weniger ideal, wenn Stoßzeiten den Ablauf
            behindern oder die Platte dauerhaft vollgestellt sein soll.
          </p>


          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-4">
            Weiterführende Informationen
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Zur Funktionsweise von Heißwasserhähnen finden Sie herstellerneutrale Produktinformationen z. B. auf der{" "}
            <a
              href="https://www.quooker.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Quooker-Website (Deutschland)
            </a>
            . Vergleichen Sie technische Daten und Installationshinweise immer mit dem konkreten System, das Sie
            planen.
          </p>

          <h2 className="font-display text-2xl md:text-3xl text-foreground mt-12 mb-6">Häufige Fragen</h2>
          <FaqAccordion items={faqs} />

          <RatgeberLocalNote
            serviceLabel="Teeküche & Büroküche"
            serviceTo="/teekueche-buero"
            extraLinks={[
              { label: "Büroeinrichtung", to: "/bueroeinrichtung" },
              { label: "Pantry oder Einbau-Teeküche", to: "/ratgeber/teekueche-pantry-oder-einbau" },
            ]}
          />

          <p className="font-serif text-sm text-muted-foreground mt-6">
            Siehe auch:{" "}
            <Link to="/ratgeber/teekueche-pantry-oder-einbau" className="text-primary hover:underline">
              Pantry oder Einbau-Teeküche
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

export default HeisswasserhahnOderWasserkocher;
