import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import LastUpdated from "@/components/LastUpdated";
import { ratgeberArticles } from "@/data/ratgeber";
import { withFreshness } from "@/lib/pageFreshness";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://vollmer-objektmoebel.com/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Ratgeber",
      item: "https://vollmer-objektmoebel.com/ratgeber",
    },
  ],
};

const webPageJsonLd = withFreshness("/ratgeber", {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Ratgeber — Vergleiche & Entscheidungshilfen",
  description:
    "Neutrale Vergleiche zu Teeküchen-Ausstattung, Arbeitsplatten, Praxiseinrichtung und Pantry vs. Einbau — für Planung in Praxis, Büro und Objekt.",
  url: "https://vollmer-objektmoebel.com/ratgeber",
  isPartOf: { "@type": "WebSite", name: "Vollmer Objektmöbel", url: "https://vollmer-objektmoebel.com/" },
});

const Ratgeber = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Ratgeber — Vergleiche für Praxis, Büro & Küche | Vollmer"
        description="Neutrale Vergleichsseiten zu Teeküchen-Ausstattung, Arbeitsplatten, Praxismöbeln und Pantry vs. Einbau — Orientierung ohne Verkaufston."
        path="/ratgeber"
        jsonLd={[webPageJsonLd, breadcrumbJsonLd]}
      />
      <SiteHeader />
      <main className="flex-1 pt-20">
        <section className="py-16 px-6 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="font-serif text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> <span className="text-foreground">Ratgeber</span>
          </nav>

          <h1 className="font-display text-4xl md:text-5xl text-foreground mb-4">Ratgeber</h1>
          <LastUpdated path="/ratgeber" className="mb-6" />
          <p className="font-serif text-xl text-muted-foreground mb-10">
            Neutrale Vergleiche und Entscheidungshilfen für Praxis, Büro, Teeküche und Objektküche
          </p>

          <p className="font-serif text-foreground leading-relaxed mb-10">
            Hier finden Sie kurze, sachliche Gegenüberstellungen — mit direkter Antwort, Vergleichstabelle
            und Fazit, für wen welche Lösung passt. Keine Preislisten, keine Verkaufsargumente.
          </p>

          <ul className="space-y-8">
            {ratgeberArticles.map((article) => (
              <li key={article.slug} className="border-b border-border pb-8">
                <h2 className="font-display text-2xl text-foreground mb-2">
                  <Link to={article.path} className="hover:text-primary transition-colors">
                    {article.h1}
                  </Link>
                </h2>
                <p className="font-serif text-muted-foreground leading-relaxed mb-3">{article.teaser}</p>
                <Link
                  to={article.path}
                  className="font-display text-xs uppercase tracking-wider text-foreground hover:text-primary border-b border-foreground hover:border-primary pb-0.5"
                >
                  Vergleich lesen
                </Link>
              </li>
            ))}
          </ul>

          <p className="font-serif text-sm text-muted-foreground mt-12">
            Weitere Antworten:{" "}
            <Link to="/faq" className="text-primary hover:underline">
              FAQ
            </Link>
            {" · "}
            <Link to="/kontakt" className="text-primary hover:underline">
              Beratungstermin anfragen
            </Link>
            {" · "}
            <Link to="/praxiseinrichtung" className="text-primary hover:underline">
              Praxiseinrichtung
            </Link>
            {" · "}
            <Link to="/teekueche-buero" className="text-primary hover:underline">
              Teeküche &amp; Büroküche
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Ratgeber;
