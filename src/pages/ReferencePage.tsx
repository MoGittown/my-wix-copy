import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SEO from "@/components/SEO";
import CtaBox from "@/components/CtaBox";
import LocalImg from "@/components/LocalImg";
import { getReference } from "@/data/references";
import { localImageUrl } from "@/data/localImages";

const ReferencePage = () => {
  const { slug = "" } = useParams();
  const ref = getReference(slug);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!ref) return <Navigate to="/404" replace />;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={ref.metaTitle}
        description={ref.metaDescription}
        path={`/referenzen/${ref.slug}`}
        image={`https://vollmer-objektmoebel.com${localImageUrl(ref.images[0].file)}`}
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ref.images.map((image, i) => (
              <figure key={image.file} className="m-0">
                <LocalImg
                  file={image.file}
                  alt={image.alt}
                  className="w-full aspect-[4/3] object-cover shadow-md"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <figcaption className="sr-only">{image.alt}</figcaption>
              </figure>
            ))}
          </div>

          <p className="font-serif text-sm text-muted-foreground mt-10">
            Passende Leistungen:{" "}
            {(ref.slug === "business-club-coworking" || ref.slug === "buero-kueche-theke") && (
              <>
                <Link to="/teekueche-buero" className="text-primary hover:underline">
                  Teeküche &amp; Büroküche
                </Link>
                {" · "}
              </>
            )}
            <Link to="/bueroeinrichtung" className="text-primary hover:underline">
              Büroeinrichtung
            </Link>
            {" · "}
            <Link to="/objektmoebel" className="text-primary hover:underline">
              Objektmöbel
            </Link>
            {" · "}
            <Link to="/praxiseinrichtung" className="text-primary hover:underline">
              Praxiseinrichtung
            </Link>
            {" · "}
            <Link to="/kontakt" className="text-primary hover:underline">
              Kontakt für Ihr Projekt
            </Link>
          </p>

          <CtaBox title="Ihr Projekt gemeinsam mit uns umsetzen?" />
        </article>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ReferencePage;
