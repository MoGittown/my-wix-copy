import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import LastUpdated from "@/components/LastUpdated";
import LocalImg from "@/components/LocalImg";
import { withFreshness } from "@/lib/pageFreshness";
import { partnerBrands } from "@/data/partners";

const PATH = "/unternehmen";

const personJsonLd = withFreshness(PATH, {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://vollmer-objektmoebel.com/#maurice-vollmer",
  name: "Maurice Vollmer",
  jobTitle: "Schreiner und Küchenbauer",
  description:
    "Gründer von Vollmer Objektmöbel: plant, verkauft und montiert Praxis-, Büro- und Kücheneinrichtungen sowie Objektmöbel in Erftstadt, Köln und Bonn.",
  worksFor: { "@id": "https://vollmer-objektmoebel.com/#business" },
  url: "https://vollmer-objektmoebel.com/unternehmen",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Schusters Garten 4",
    postalCode: "50374",
    addressLocality: "Erftstadt",
    addressCountry: "DE",
  },
  email: "office@vollmer-objektmoebel.com",
  telephone: "+491788576150",
});

const businessJsonLd = withFreshness(PATH, {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://vollmer-objektmoebel.com/#business",
  name: "Vollmer Objektmöbel",
  url: "https://vollmer-objektmoebel.com",
  foundingDate: "2017",
  founder: { "@id": "https://vollmer-objektmoebel.com/#maurice-vollmer" },
  telephone: "+491788576150",
  email: "office@vollmer-objektmoebel.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Schusters Garten 4",
    postalCode: "50374",
    addressLocality: "Erftstadt",
    addressCountry: "DE",
  },
  areaServed: ["Erftstadt", "Rhein-Erft-Kreis", "Köln", "Bonn"],
});

const Unternehmen = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Unternehmen — Vollmer Objektmöbel aus Erftstadt"
        description="Maurice Vollmer, Schreiner und Küchenbauer, gründete 2017 Vollmer Objektmöbel in Erftstadt. Planung, Verkauf und Montage von Praxis-, Büro- und Kücheneinrichtung für Erftstadt, Köln und Bonn."
        path={PATH}
        jsonLd={[personJsonLd, businessJsonLd]}
      />
      <SiteHeader />
      <main className="flex-1 pt-20">
        <section className="py-16 px-6 max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl text-foreground mb-4 text-center">Über das Unternehmen</h1>
          <LastUpdated path={PATH} className="text-center mb-8" />

          {/*
            TODO (nicht öffentlich sichtbar): Portraitfoto Maurice Vollmer für diese Seite ergänzen
            TODO (nicht öffentlich sichtbar): Projektanzahl nach verifizierter Zahl ergänzen
          */}

          <p className="font-serif text-foreground leading-relaxed mb-6">
            Vollmer Objektmöbel wird von Maurice Vollmer geführt — Schreiner und Küchenbauer mit Sitz in Erftstadt
            (Schusters Garten 4, 50374 Erftstadt), der unter anderem auf seinem Heimwerker-Ratgeber{" "}
            <a
              href="https://werkundheim.de/ueber-mich/"
              target="_blank"
              rel="noopener"
              className="text-primary hover:underline"
            >
              Werk und Heim
            </a>{" "}
            schreibt und auf{" "}
            <a
              href="https://www.traumkuechencheck.de/"
              target="_blank"
              rel="noopener"
              className="text-primary hover:underline"
            >
              TraumküchenCheck
            </a>{" "}
            Küchenratgeber veröffentlicht. Das Unternehmen besteht seit 2017.
          </p>
          <p className="font-serif text-foreground leading-relaxed mb-6">
            Es gibt keine eigene Werkstatt. Maurice Vollmer plant, verkauft und montiert Fertigteile sowie Maßanfertigungen,
            die von Partnerbetrieben hergestellt werden. Zusätzlich übernimmt er Montageaufträge für andere Unternehmen.
          </p>
          <p className="font-serif text-foreground leading-relaxed mb-10">
            Zum Leistungsspektrum gehören Praxiseinrichtung, Büro- und Coworking-Einrichtung, Objektmöbel (unter anderem
            Co-Living und Micro-Apartments), Teeküchen, Stahlküchen, Einbauküchen sowie Projektbegleitung und Montage.
            Einzugsgebiet sind Erftstadt, der Rhein-Erft-Kreis sowie Köln und Bonn. Als bestätigter Referenzkunde ist Regus
            genannt — siehe{" "}
            <Link to="/referenzen/business-club-coworking" className="text-primary hover:underline">
              Business Club Coworking-Referenz
            </Link>
            .
          </p>

          <LocalImg
            file="81b6c4_f6091a239a244506abda8c64f9469116~mv2.jpg"
            alt="Einbauküche — Planung und Montage durch Vollmer Objektmöbel"
            className="w-full shadow-lg mb-12 h-auto"
            loading="lazy"
          />

          <h2 className="font-display text-3xl text-foreground mb-4">
            Marken und Hersteller, mit denen wir arbeiten
          </h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            Für Küchen, Geräte und Ausstattung arbeiten wir mit folgenden Marken und Herstellern (wie auf der Startseite
            im Partner-Banner):
          </p>
          <ul className="font-serif text-foreground leading-relaxed mb-8 columns-1 sm:columns-2 gap-8 list-disc pl-6">
            {partnerBrands.map((brand) => (
              <li key={brand.name} className="mb-1">
                {brand.name}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-12 items-center">
            {partnerBrands.map((brand) => (
              <div key={brand.file} className="flex items-center justify-center min-h-[4rem] px-2">
                <LocalImg
                  file={brand.file}
                  alt={brand.alt}
                  className="max-h-12 max-w-full object-contain w-auto h-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <h2 className="font-display text-3xl text-foreground mb-4">Arbeitsweise</h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-6">
            Beratung und Aufmaß erfolgen vor Ort beim Kunden. Auf Basis der Planung werden Komponenten bei Partnern
            bestellt und vor Ort montiert — inklusive der Abstimmung von Anschlüssen und, bei Bedarf, der Koordination
            weiterer Gewerke. Details zu einzelnen Leistungen finden Sie unter{" "}
            <Link to="/praxiseinrichtung" className="text-primary hover:underline">
              Praxiseinrichtung
            </Link>
            ,{" "}
            <Link to="/bueroeinrichtung" className="text-primary hover:underline">
              Büroeinrichtung
            </Link>
            ,{" "}
            <Link to="/objektmoebel" className="text-primary hover:underline">
              Objektmöbel
            </Link>
            ,{" "}
            <Link to="/kuechenstudio-erftstadt" className="text-primary hover:underline">
              Küchenstudio Erftstadt
            </Link>{" "}
            und{" "}
            <Link to="/projektbegleitung" className="text-primary hover:underline">
              Projektbegleitung
            </Link>
            .
          </p>

          <h2 className="font-display text-3xl text-foreground mt-12 mb-4">Kontakt</h2>
          <p className="font-serif text-muted-foreground leading-relaxed mb-4">
            Telefon:{" "}
            <a href="tel:+491788576150" className="text-primary hover:underline">
              0178 8576150
            </a>
            <br />
            E-Mail:{" "}
            <a href="mailto:office@vollmer-objektmoebel.com" className="text-primary hover:underline">
              office@vollmer-objektmoebel.com
            </a>
          </p>
          <p className="font-serif text-muted-foreground leading-relaxed">
            Vereinbaren Sie einen Beratungstermin über die{" "}
            <Link to="/kontakt" className="text-primary hover:underline">
              Kontaktseite
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Unternehmen;
