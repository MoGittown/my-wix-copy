import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import CtaBox from "@/components/CtaBox";
import LocalImg from "@/components/LocalImg";
import LastUpdated from "@/components/LastUpdated";
import { getReference, type ReferenceItem } from "@/data/references";
import { localImageUrl } from "@/data/localImages";
import { withFreshness } from "@/lib/pageFreshness";

const SITE = "https://vollmer-objektmoebel.com";

type RelatedLink = { label: string; to: string };

function relatedServiceLinks(ref: ReferenceItem): RelatedLink[] {
  const links: RelatedLink[] = [];

  if (
    ref.slug === "business-club-coworking" ||
    ref.slug === "buero-kueche-theke"
  ) {
    links.push({ label: "Teeküche & Büroküche", to: "/teekueche-buero" });
  }

  if (ref.slug === "wohn-kueche-naturstein" || ref.slug === "kueche-dachgeschoss") {
    links.push({ label: "Küchenstudio Erftstadt", to: "/kuechenstudio-erftstadt" });
  }

  if (
    ref.slug === "schlafzimmer-dachschraege" ||
    ref.slug === "badezimmer-waschtisch" ||
    ref.slug === "regal-wohnzimmer" ||
    ref.slug === "ankleidezimmer-dachschraege"
  ) {
    links.push({ label: "Objektmöbel", to: "/objektmoebel" });
  }

  if (ref.slug === "krankenhausausstattung") {
    links.push({ label: "Praxiseinrichtung", to: "/praxiseinrichtung" });
  }

  // Bestehende allgemeine Querverweise beibehalten, ohne Duplikate
  const extras: RelatedLink[] = [
    { label: "Büroeinrichtung", to: "/bueroeinrichtung" },
    { label: "Objektmöbel", to: "/objektmoebel" },
    { label: "Praxiseinrichtung", to: "/praxiseinrichtung" },
    { label: "Kontakt für Ihr Projekt", to: "/kontakt" },
  ];

  for (const extra of extras) {
    if (!links.some((l) => l.to === extra.to)) links.push(extra);
  }

  return links;
}

const ReferencePage = () => {
  const { slug = "" } = useParams();
  const ref = getReference(slug);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!ref) return <Navigate to="/404" replace />;

  const path = `/referenzen/${ref.slug}`;
  const related = relatedServiceLinks(ref);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Start", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Referenzen", item: `${SITE}/referenzen` },
      { "@type": "ListItem", position: 3, name: ref.title, item: `${SITE}${path}` },
    ],
  };

  const webPageJsonLd = withFreshness(path, {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: ref.title,
    description: ref.metaDescription,
    url: `${SITE}${path}`,
    primaryImageOfPage: `${SITE}${localImageUrl(ref.images[0].file)}`,
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={ref.metaTitle}
        description={ref.metaDescription}
        path={path}
        image={`https://vollmer-objektmoebel.com${localImageUrl(ref.images[0].file)}`}
        jsonLd={[webPageJsonLd, breadcrumbJsonLd]}
      />
      <SiteHeader />
      <main className="flex-1 pt-20">
        <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto px-6 pt-8 font-serif text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Start
          </Link>{" "}
          <span aria-hidden>›</span>{" "}
          <Link to="/referenzen" className="hover:text-primary">
            Referenzen
          </Link>{" "}
          <span aria-hidden>›</span>{" "}
          <span className="text-foreground">{ref.tags[0]}</span>
        </nav>

        <article className="max-w-5xl mx-auto px-6 py-10">
          <LastUpdated path={path} className="mb-6" />
          <h1 className="font-display text-3xl md:text-5xl text-foreground mb-6">{ref.title}</h1>
          <div className="flex flex-wrap gap-2 mb-8">
            {ref.tags.map((t) => (
              <span
                key={t}
                className="inline-block bg-secondary px-3 py-1 font-display text-xs uppercase tracking-wide text-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="font-serif text-foreground leading-relaxed space-y-5 mb-10">
            {ref.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {(ref.slug === "business-club-coworking" || ref.slug === "buero-kueche-theke") && (
              <p>
                Mehr zur Planung und Montage:{" "}
                <Link to="/teekueche-buero" className="text-primary hover:underline">
                  Teeküche fürs Büro &amp; Büroküche
                </Link>
                .
              </p>
            )}
            {(ref.slug === "wohn-kueche-naturstein" || ref.slug === "kueche-dachgeschoss") && (
              <p>
                Mehr zur Küchenplanung:{" "}
                <Link to="/kuechenstudio-erftstadt" className="text-primary hover:underline">
                  Küchenstudio Erftstadt
                </Link>
                .
              </p>
            )}
            {(ref.slug === "schlafzimmer-dachschraege" ||
              ref.slug === "badezimmer-waschtisch" ||
              ref.slug === "regal-wohnzimmer" ||
              ref.slug === "ankleidezimmer-dachschraege") && (
              <p>
                Passende Leistung:{" "}
                <Link to="/objektmoebel" className="text-primary hover:underline">
                  Objektmöbel &amp; Maßanfertigungen
                </Link>
                .
              </p>
            )}
          </div>

          {/* Vollständige Fotos ohne Beschnitt (Hoch-/Querformat behalten natürliches Seitenverhältnis) */}
          <div className="columns-1 sm:columns-2 lg:columns-3 [column-gap:1rem]">
            {ref.images.map((image, i) => (
              <figure key={image.file} className="mb-4 break-inside-avoid">
                <LocalImg
                  file={image.file}
                  alt={image.alt}
                  className="w-full h-auto shadow-md"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <figcaption className="sr-only">{image.alt}</figcaption>
              </figure>
            ))}
          </div>

          <p className="font-serif text-sm text-muted-foreground mt-10">
            Passende Leistungen:{" "}
            {related.map((link, i) => (
              <span key={link.to}>
                {i > 0 && " · "}
                <Link to={link.to} className="text-primary hover:underline">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>

          <CtaBox title="Ihr Projekt gemeinsam mit uns umsetzen?" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ReferencePage;
