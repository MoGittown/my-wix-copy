import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, Phone, Mail, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SEO from "@/components/SEO";
import LocalImg from "@/components/LocalImg";
import projektEichenschrank from "@/assets/projekt-eichenschrank.jpg";
import projektBadmoebel from "@/assets/projekt-badmoebel.jpg";
import projektSideboardDetail from "@/assets/projekt-sideboard-detail.jpg";
import projektSideboardSchublade from "@/assets/projekt-sideboard-schublade.jpg";
import projektSideboardGrau from "@/assets/projekt-sideboard-grau.jpg";
import projektSchubladeEiche from "@/assets/projekt-schublade-eiche.jpg";
import projektBadJuergen from "@/assets/projekt-bad-juergen.jpg";
import projektBadJuergen2 from "@/assets/projekt-bad-juergen-2.jpg";
import projektKuecheNussbaum from "@/assets/projekt-kueche-nussbaum.jpg";
import projektKuecheMiele from "@/assets/projekt-kueche-miele.jpg";
import projektKuecheNaturstein from "@/assets/projekt-kueche-naturstein.jpg";
import projektKuecheSpiegelwand from "@/assets/projekt-kueche-spiegelwand.jpg";
import projektKuecheMieleDetail from "@/assets/projekt-kueche-miele-detail.jpg";
import projektKuecheNussbaumAbend from "@/assets/projekt-kueche-nussbaum-abend.jpg";
import projektKuecheNussbaumTag from "@/assets/projekt-kueche-nussbaum-tag.jpg";
import projektKuecheAnthrazitInsel from "@/assets/projekt-kueche-anthrazit-insel.jpg";
import projektKuecheBlauAnthrazit from "@/assets/projekt-kueche-blau-anthrazit.jpg";
import projektDetailMuehlen from "@/assets/projekt-detail-muehlen.jpg";
import projektDetailArmatur from "@/assets/projekt-detail-armatur.jpg";
import projektKuecheAnthrazitUebersicht from "@/assets/projekt-kueche-anthrazit-uebersicht.jpg";
import projektKuecheAnthrazitPetrol from "@/assets/projekt-kueche-anthrazit-petrol.jpg";
import SiteFooter from "@/components/SiteFooter";
import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";

const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero-maurice-vollmer-objektmoebel.webp",
    imageJpg: "/images/hero-maurice-vollmer-objektmoebel.jpg",
    alt: "Maurice Vollmer, Gründer von Vollmer Objektmöbel, bei der Beratung zu Praxis-, Büro- und Kücheneinrichtung",
    width: 1621,
    height: 1080,
    lines: ["Freiraum für Kreativität entsteht", "mit jedem neuen Raum", "ob Küchen, Praxis oder Büro"],
  },
  {
    image: "/images/hero-praxiseinrichtung-empfang.webp",
    imageJpg: "/images/hero-praxiseinrichtung-empfang.jpg",
    alt: "Praxiseinrichtung mit Empfangsbereich – geplant und montiert von Vollmer Objektmöbel in Erftstadt, Köln und Bonn",
    width: 1611,
    height: 1080,
    lines: ["Praxiseinrichtungen"],
  },
  {
    image: "/images/hero-einbaukueche-exklusiv.webp",
    imageJpg: "/images/hero-einbaukueche-exklusiv.jpg",
    alt: "Exklusive Einbauküche mit hochwertiger Planung und Montage durch Vollmer Objektmöbel",
    width: 1440,
    height: 1080,
    lines: ["Exklusive Küchen"],
  },
  {
    image: "/images/hero-projektbegleitung-montage.webp",
    imageJpg: "/images/hero-projektbegleitung-montage.jpg",
    alt: "Projektbegleitung und Montage von Objektmöbeln auf der Baustelle",
    width: 1620,
    height: 1080,
    lines: ["Projektbegleitung"],
  },
  {
    image: "/images/hero-coworking-objektmoebel.webp",
    imageJpg: "/images/hero-coworking-objektmoebel.jpg",
    alt: "Coworking-Space mit Objektmöbeln und Gemeinschaftsbereich – Einrichtung von Vollmer Objektmöbel",
    width: 1620,
    height: 1080,
    lines: ["Coworking Spaces"],
  },
];

const projectGallery = [
  {
    src: projektEichenschrank,
    caption: "Einbauschrank in Eiche – maßgefertigt mit Schublade und Kleiderlift",
    alt: "Maßgefertigter Einbauschrank in Eiche mit Schublade und Kleiderlift – Objektmöbel von Vollmer",
  },
  {
    src: projektBadmoebel,
    caption: "Badmöbel mit Doppelwaschtisch und Hochschrank in Eiche-Optik",
    alt: "Badmöbel mit Doppelwaschtisch und Hochschrank in Eiche-Optik – maßgefertigte Objekteinrichtung",
  },
  {
    src: projektBadJuergen,
    caption: "Badezimmer mit Doppelwaschtisch in Eiche-Optik – maßgefertigt",
    alt: "Maßgefertigtes Badezimmer mit Doppelwaschtisch in Eiche-Optik",
  },
  {
    src: projektBadJuergen2,
    caption: "Hochschrank in Eiche-Optik mit Schubladen – passend zum Waschtisch",
    alt: "Hochschrank in Eiche-Optik mit Schubladen, abgestimmt auf den Waschtisch",
  },
  {
    src: projektKuecheNussbaum,
    caption: "Küche in Nussbaum mit Naturstein-Arbeitsplatte und Kochinsel",
    alt: "Einbauküche in Nussbaum mit Naturstein-Arbeitsplatte und freistehender Kochinsel",
  },
  {
    src: projektKuecheMiele,
    caption: "Hochglanz-Küchenzeile mit Miele-Einbaugeräten und Naturstein-Arbeitsplatte",
    alt: "Hochglanz-Einbauküche mit Miele-Geräten und Naturstein-Arbeitsplatte",
  },
  {
    src: projektKuecheNaturstein,
    caption: "Küche in Nussbaum mit großzügiger Naturstein-Arbeitsplatte und Spiegel-Rückwand",
    alt: "Wohnküche in Nussbaum mit Natursteinplatte und raumvergrößernder Spiegel-Rückwand",
  },
  {
    src: projektKuecheAnthrazitInsel,
    caption: "Landhaus-Küche in Anthrazit mit Kochinsel und Naturstein-Arbeitsplatte",
    alt: "Landhaus-Einbauküche in Anthrazit mit Kochinsel und Naturstein-Arbeitsplatte",
  },
  {
    src: projektKuecheBlauAnthrazit,
    caption: "Küche in Anthrazit kombiniert mit petrolblauer Kochinsel",
    alt: "Einbauküche in Anthrazit mit petrolblauer Kochinsel",
  },
  {
    src: projektKuecheAnthrazitUebersicht,
    caption: "Moderne Anthrazit-Küche mit freistehender Kochinsel und Keramikspüle",
    alt: "Moderne Anthrazit-Einbauküche mit freistehender Kochinsel und Keramikspüle",
  },
  {
    src: projektKuecheAnthrazitPetrol,
    caption: "Anthrazit-Landhausküche mit petrolblauer Kochinsel und offenen Holzregalen",
    alt: "Anthrazit-Landhausküche mit petrolblauer Kochinsel und offenen Holzregalen",
  },
  {
    src: projektDetailArmatur,
    caption: "Detailansicht: Edelstahl-Armatur mit Doppel-Keramikspüle auf Naturstein",
    alt: "Edelstahl-Armatur mit Doppel-Keramikspüle auf Naturstein-Arbeitsplatte",
  },
  {
    src: projektDetailMuehlen,
    caption: "Detailansicht: Naturstein-Arbeitsplatte mit dezenter Maserung",
    alt: "Naturstein-Arbeitsplatte mit dezenter Maserung in der Einbauküche",
  },
  {
    src: projektKuecheNussbaumTag,
    caption: "Nussbaum-Küche mit Spiegel-Rückwand bei Tageslicht",
    alt: "Nussbaum-Wohnküche mit Spiegel-Rückwand bei Tageslicht",
  },
  {
    src: projektKuecheNussbaumAbend,
    caption: "Nussbaum-Kochinsel mit Naturstein – stimmungsvoll bei Abendlicht",
    alt: "Nussbaum-Kochinsel mit Naturstein-Arbeitsplatte bei Abendlicht",
  },
  {
    src: projektKuecheSpiegelwand,
    caption: "Küche mit raumvergrößernder Spiegel-Rückwand und Nussbaum-Wandregal",
    alt: "Einbauküche mit Spiegel-Rückwand und Nussbaum-Wandregal",
  },
  {
    src: projektKuecheMieleDetail,
    caption: "Detailansicht: Miele-Backofen-Turm in Hochglanz-Weiß",
    alt: "Miele-Backofen-Turm in Hochglanz-Weiß als Teil der Einbauküche",
  },
  {
    src: projektSideboardDetail,
    caption: "Sideboard in Grau matt mit Eiche-Schubladen – Detailansicht",
    alt: "Sideboard in Grau matt mit Eiche-Schubladen – Detail der Objektmöbel",
  },
  {
    src: projektSideboardSchublade,
    caption: "Sideboard mit massiver Eiche-Schublade und filigraner Front",
    alt: "Sideboard mit massiver Eiche-Schublade und filigraner Front",
  },
  {
    src: projektSideboardGrau,
    caption: "Sideboard in Grau matt auf schlanken Metallfüßen",
    alt: "Sideboard in Grau matt auf schlanken Metallfüßen – maßgefertigtes Objektmöbel",
  },
  {
    src: projektSchubladeEiche,
    caption: "Massive Eiche-Schublade mit traditioneller Zinkenverbindung",
    alt: "Massive Eiche-Schublade mit traditioneller Zinkenverbindung",
  },
];

const portfolioItems = [
  {
    file: "81b6c4_a39ec49f754b4e87871417e45a09abf3~mv2_d_5760_3840_s_4_2.jpeg",
    title: "Objektmöbel",
    href: "/objektmoebel",
    alt: "Objektmöbel für Büros, Coworking-Areas und Micro-Apartments von Vollmer Objektmöbel",
    items: ["Singlebüros", "Coworking Areas", "Micro-Apartments", "Co-Living", "Empfangsbereiche"],
  },
  {
    file: "81b6c4_19e898634e5d4d6e998c6ef5bdc52841~mv2_d_3477_2332_s_2.jpeg",
    title: "Praxiseinrichtung",
    href: "/praxiseinrichtung",
    alt: "Praxiseinrichtung mit Empfangsbereich und Wartezone – geplant von Vollmer Objektmöbel",
    items: ["Empfangsbereiche", "Wartezonen", "Behandlungsräume"],
  },
  {
    file: "81b6c4_46a9aebeb77d41c0b2871d3465386966~mv2_d_3500_2625_s_4_2.jpeg",
    title: "Küchenstudio",
    href: "/kuechenstudio-erftstadt",
    alt: "Modernes Küchenstudio: Einbauküche mit hochwertiger Planung und Montage",
    items: ["Objektküchen", "Teeküchen", "Coworking", "Privathaushalte", "langlebige Stahlküchen"],
  },
  {
    file: "81b6c4_f6d1c59b161d4864abf8d1cbf3735b70~mv2_d_4500_3000_s_4_2.jpeg",
    title: "Projektbegleitung",
    href: "/projektbegleitung",
    alt: "Projektbegleitung und Bauleitung für Einrichtungsprojekte durch Vollmer Objektmöbel",
    items: [
      "Bauleitung auf der Baustelle",
      "Koordinierung von Gewerken",
      "Erstellung des Bauzeitenplans",
      "Wir haben ein umfangreiches Netzwerk für alle Gewerke",
    ],
  },
];

const testimonials = [
  {
    name: "Rüdiger Geist",
    role: "privat",
    text: "Wir haben von Vollmer Objektmöbel unsere Küche aufwerten lassen. Planung, Durchführung und auch die Kosten, alles zu unserer absoluten Zufriedenheit! Angenehme und kompetente Projektdurchführung. Eine volle Empfehlung!",
  },
  {
    name: "Nondas Kalpakidis",
    role: "Projektmanager",
    text: "Während meiner Tätigkeit als Projektmanager für den weltweit größten Business Center Anbieter Regus, haben wir gemeinsam mit Herrn Vollmer die Lounge eingerichtet. Sowohl die Kommunikation wie auch die Ausführung und Qualität seiner Arbeit waren auf Top Niveau. Ich freue mich bereits auf kommende Projekte. Wir haben eine Offene Küche mit Sitzmöglichkeit, Copy-points, Meeting booths (doppelte Sitznische), Designer Tische und weiter hochwertige Möbel implementiert",
  },
  {
    name: "Christian O.",
    role: "privat",
    text: "Wir haben vom Herrn Vollmer und seinem Team unsere neue Küche einrichten lassen. Vom ersten Schritt an wurden unsere Designvorgaben und Ideen mit viel Sinn fürs Detail und einer kosteneffizienten Planung perfekt in eine wunderschöne Küche umgesetzt. Die Kommunikation war immer sehr angenehm und unkompliziert. Seine Arbeitsweise ist strukturiert, präzise und sauber. Es gibt keine Ecke, die nicht sauber verarbeitet ist. Selbst nicht verschuldete, unvorhergesehene Probleme wurden unkompliziert und schnell gelöst. Eine absolute Empfehlung! Wir freuen uns schon auf die nächsten Projekte.",
  },
  {
    name: "Lu Kn",
    role: "privat",
    text: "Wir haben uns von Herrn Vollmer nach unseren Vorstellungen und Ideen eine Küche planen und aufbauen lassen. Dies ist jetzt meine dritte geplante Küche und mit Abstand vom Ergebnis her die Schönste. Herr Vollmer hat unsere Ideen aufgenommen, aber auch selber Impulse gegeben, wie z.B. ein Naturbrett als Tresen, passt super zum Rest der Küche. Ein Landschaftsmotiv hinter Glas als Spritzschutz am Herd macht die Küche direkt persönlicher. Die ganze Abwicklung, Terminabsprachen und sonstige Kommunikation lief prima. Handwerklich wurde sehr sauber gearbeitet. Erlebt man leider nicht mehr so oft. Auch die Reklamation eines Transportschäden und Austausch des beschädigten Unterschrank war schnell und zügig erledigt. Gerne wieder, vielen Dank!",
  },
];

const partners = [
  { name: "Nobilia", file: "81b6c4_27dd97ac85394ead87eea5e95abd3a3b~mv2.jpg" },
  { name: "Häcker", file: "81b6c4_dc784e7a8ada4debbe68f46e1ea2c2d6~mv2.jpg" },
  { name: "Naber", file: "81b6c4_da4bff6f67124dedaea97564f4c45cc2~mv2.jpg" },
  { name: "Siemens", file: "81b6c4_fd19d21d6cd14559bd179107b610eda8~mv2.jpg" },
  { name: "Miele", file: "81b6c4_85dd458999924388bfb78dac3cfdcb7a~mv2.jpg" },
  { name: "Neff", file: "81b6c4_38a756a0e4574fb3b06d30229c86ee73~mv2.jpg" },
  { name: "Amica", file: "81b6c4_8589b1fe154c48fcb5b38b9ac624567c~mv2.jpg" },
  { name: "Berbel", file: "81b6c4_69c05082ee8b4d35b8eda4fb685416a3~mv2.jpg" },
  { name: "Blanco", file: "81b6c4_105b35c5ed5f4dae95fa0a831e4ced62~mv2.jpg" },
  { name: "Horatec", file: "81b6c4_f1314268081444f9a8af92b988dca75a~mv2.jpg" },
  { name: "Stengel", file: "81b6c4_232be34fa32d44a6bbb452aeab015b4d~mv2.jpg" },
  { name: "Priess", file: "81b6c4_f8565afcc4b84abba67dce187a846844~mv2.jpg" },
  { name: "Quooker", file: "81b6c4_146afba9c83141bea2b8a6f7e58d2c1b~mv2.jpg" },
];

// LocalBusiness JSON-LD mit vollständigem Leistungsspektrum; founder verweist auf Person
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://vollmer-objektmoebel.com/#business",
  "name": "Vollmer Objektmöbel",
  "description": "Vollausstatter für Praxiseinrichtung, Büroeinrichtung, Objektmöbel, Teeküchen, Stahlküchen, Projektbegleitung und maßgefertigte Einbauküchen. Von der 3D-Planung über Gewerke-Koordination bis zur schlüsselfertigen Montage.",
  "url": "https://vollmer-objektmoebel.com",
  "image": "https://vollmer-objektmoebel.com/og-image.jpg",
  "telephone": "+491788576150",
  "email": "office@vollmer-objektmoebel.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Schusters Garten 4",
    "postalCode": "50374",
    "addressLocality": "Erftstadt",
    "addressCountry": "DE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.8117,
    "longitude": 6.7847
  },
  "areaServed": [
    { "@type": "City", "name": "Erftstadt" },
    { "@type": "City", "name": "Köln" },
    { "@type": "City", "name": "Bonn" },
    { "@type": "City", "name": "Brühl" },
    { "@type": "City", "name": "Hürth" },
    { "@type": "City", "name": "Kerpen" },
    { "@type": "City", "name": "Frechen" },
    { "@type": "City", "name": "Wesseling" },
    { "@type": "AdministrativeArea", "name": "Rhein-Erft-Kreis" }
  ],
  "knowsAbout": [
    "Praxiseinrichtung",
    "Arztpraxis-Ausstattung",
    "Empfangstresen",
    "Behandlungsraum-Möbel",
    "Büroeinrichtung",
    "Coworking-Einrichtung",
    "Teeküchen",
    "Büroküchen",
    "Objektküchen",
    "Objektmöbel",
    "Co-Living-Einrichtung",
    "Micro-Apartments",
    "Stahlküchen",
    "Einbauküchen",
    "Küchenplanung",
    "3D-Küchenplanung",
    "Küchenmontage",
    "Projektbegleitung",
    "Bauleitung",
    "Gewerke-Koordination"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Leistungen",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Praxiseinrichtung",
          "description": "Komplette Ausstattung von Arztpraxen, Zahnarztpraxen und medizinischen Behandlungsräumen mit Empfangstresen, Wartezonen und desinfektionsmittelbeständigen Möbeln."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Büroeinrichtung & Coworking-Ausstattung",
          "description": "Einrichtung von Einzelbüros, Coworking-Spaces, Business Clubs und Firmen-Lounges mit ergonomischen Möbeln und Meeting-Räumen."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Teeküchen & Büroküchen",
          "description": "Pantry-Küchen und Gemeinschaftsküchen für Büros und Coworking-Spaces — langlebig und funktional für hohe Nutzungsintensität."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Objektmöbel für Co-Living & Micro-Apartments",
          "description": "Skalierbare Einrichtungslösungen für Bauträger und Betreiber von Micro-Apartments und Co-Living-Projekten."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Stahlküchen",
          "description": "Langlebige, hygienische Stahlküchen für Gastronomie, Kantinen, Coworking-Spaces und Privathaushalte."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Einbauküchen",
          "description": "Maßgefertigte Küchen für Privathaushalte inklusive 3D-Planung und schlüsselfertiger Montage."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Projektbegleitung & Bauleitung",
          "description": "Gewerke-Koordination, Bauzeitenplan und Bauleitung für Einrichtungsprojekte mit mehreren beteiligten Gewerken."
        }
      }
    ]
  },
  "founder": { "@id": "https://vollmer-objektmoebel.com/#maurice-vollmer" },
  "foundingDate": "2017",
  "vatID": "DE123513601"
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://vollmer-objektmoebel.com/#maurice-vollmer",
  name: "Maurice Vollmer",
  jobTitle: "Schreiner und Küchenbauer",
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
};

const Index = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [currentPartner, setCurrentPartner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPartner((prev) => (prev + 1) % partners.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const location = useLocation();
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target) {
      requestAnimationFrame(() => {
        document.querySelector(`#${target}`)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Vollmer Objektmöbel | Praxis, Büro, Objektmöbel & Küchen — Erftstadt"
        description="Vollausstatter für Praxiseinrichtung, Büroeinrichtung, Objektmöbel, Teeküchen, Stahlküchen, Projektbegleitung & maßgefertigte Einbauküchen. 3D-Planung, schlüsselfertige Montage für Erftstadt, Köln, Bonn, Brühl."
        path="/"
        jsonLd={[localBusinessJsonLd, personJsonLd]}
      />
      <SiteHeader />

      <HeroSlider slides={heroSlides} />

      {/* SEO H1 + faktische Intro — genau ein H1 */}
      <section id="about" className="py-16 md:py-24 px-4 sm:px-6 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-6 leading-snug">
            Praxis-, Büro- und Kücheneinrichtung in Erftstadt, Köln &amp; Bonn
          </h1>
          <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
            Vollmer Objektmöbel ist das Unternehmen von Maurice Vollmer, Schreiner und Küchenbauer mit Sitz in Erftstadt
            (Schusters Garten 4, 50374 Erftstadt). Seit 2017 plant, verkauft und montiert er Einrichtungen für Praxen,
            Büros, Coworking, Objektmöbel sowie Teeküchen, Stahlküchen und Einbauküchen.
          </p>
          <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
            Es gibt keine eigene Werkstatt: Fertigteile und Maßanfertigungen stammen von Partnerbetrieben; Vollmer
            Objektmöbel übernimmt Planung, Verkauf und Montage — auch als Montagepartner für andere Unternehmen.
          </p>
          <p className="font-serif text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
            Einzugsgebiet sind Erftstadt, der Rhein-Erft-Kreis sowie Köln und Bonn. Bestätigte Referenz: Einrichtung für
            Regus.
          </p>
          <h2 className="font-display text-sm sm:text-base md:text-lg text-primary tracking-wide mb-6 md:mb-8 leading-relaxed">
            Innenausbau · Exklusive Küchen · Praxisräume · Büros · Co-working-Spaces · Co-Living · Micro-Apartments
          </h2>
          <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Wir beraten Sie gerne in einem persönlichen Gespräch —{" "}
            <Link to="/kontakt" className="text-primary hover:underline">
              Kontakt aufnehmen
            </Link>{" "}
            oder mehr{" "}
            <Link to="/unternehmen" className="text-primary hover:underline">
              über das Unternehmen
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 px-4 sm:px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground text-center mb-10 md:mb-16">Portfolio</h2>
          <div className="grid sm:grid-cols-2 gap-5 md:gap-8">
            {portfolioItems.map((item) => (
              <Link key={item.title} to={item.href} className="group relative overflow-hidden aspect-square block">
                <LocalImg
                  file={item.file}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8">
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-white mb-2 md:mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">{item.title}</h3>
                  <ul className="space-y-1 font-serif">
                    {item.items.map((li) => (
                      <li key={li} className="text-white text-sm sm:text-base md:text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">• {li}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Neueste Projekte Slider */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-background">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-8 md:mb-10 leading-snug">Hier finden Sie unsere neuesten Projekte.</h2>
          <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
            {projectGallery.map((slide, i) => {
              const isActive = i === currentProject;
              return (
                <img
                  key={i}
                  src={slide.src}
                  alt={slide.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isActive ? "opacity-100" : "opacity-0"}`}
                  loading={i <= 1 ? "eager" : "lazy"}
                  decoding="async"
                />
              );
            })}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pt-10 md:pt-12 pb-4 md:pb-5 px-4 md:px-6 text-center">
              <p className="font-display text-xs sm:text-sm md:text-base text-white">{projectGallery[currentProject]?.caption}</p>
            </div>
            <button onClick={() => setCurrentProject((p) => (p - 1 + projectGallery.length) % projectGallery.length)} className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-1.5 md:p-2" aria-label="Vorheriges Projekt">
              <ChevronLeft className="w-5 h-5 md:w-7 md:h-7" />
            </button>
            <button onClick={() => setCurrentProject((p) => (p + 1) % projectGallery.length)} className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-1.5 md:p-2" aria-label="Nächstes Projekt">
              <ChevronRight className="w-5 h-5 md:w-7 md:h-7" />
            </button>
            <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
              {projectGallery.map((_, i) => (
                <button key={i} onClick={() => setCurrentProject(i)} className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-colors ${i === currentProject ? "bg-primary" : "bg-white/60"}`} aria-label={`Projekt ${i + 1}`} />
              ))}
            </div>
          </div>
          <a href="/referenzen" className="inline-block mt-6 md:mt-8 font-display text-xs sm:text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-1">
            Alle Referenzen ansehen
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section id="clients" className="py-16 md:py-24 px-4 sm:px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground text-center mb-10 md:mb-16">Kundenstimmen</h2>
          <div className="grid md:grid-cols-2 gap-5 md:gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card border border-border p-5 md:p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-secondary flex items-center justify-center font-display text-lg md:text-xl text-foreground shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display text-foreground">{t.name}</h3>
                    <p className="font-serif text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
                <p className="font-serif text-sm sm:text-base text-muted-foreground leading-relaxed italic">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 px-6 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-10">Einige unserer Partner</h2>
          <div className="relative h-32 flex items-center justify-center overflow-hidden">
            {partners.map((p, i) => {
              const isActive = i === currentPartner;
              const isNeighbor =
                i === (currentPartner + 1) % partners.length ||
                i === (currentPartner - 1 + partners.length) % partners.length;
              if (!isActive && !isNeighbor) return null;
              return (
                <div
                  key={p.name}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-0"}`}
                >
                  <LocalImg
                    file={p.file}
                    alt={`Logo ${p.name}`}
                    className="max-h-24 max-w-full object-contain w-auto h-auto"
                    loading="lazy"
                  />
                </div>
              );
            })}
            <button
              onClick={() => setCurrentPartner((p) => (p - 1 + partners.length) % partners.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-foreground/70 hover:text-foreground p-2"
              aria-label="Vorheriger Partner"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={() => setCurrentPartner((p) => (p + 1) % partners.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-foreground/70 hover:text-foreground p-2"
              aria-label="Nächster Partner"
            >
              <ChevronRight size={28} />
            </button>
          </div>
          <p className="font-serif text-sm text-muted-foreground mt-6">{partners[currentPartner].name}</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground text-center mb-10 md:mb-16">Kontakt</h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-5 md:space-y-6 font-serif">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2">Vollmer Objektmöbel</h3>
                <p className="text-muted-foreground">Maurice Vollmer</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div className="text-muted-foreground">
                  <p>Schusters Garten 4</p>
                  <p>50374 Erftstadt</p>
                  <p>Deutschland</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div className="text-muted-foreground">
                  <a href="tel:+491788576150" className="hover:text-primary transition-colors block">0178 8576150</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:office@vollmer-objektmoebel.com" className="text-primary hover:underline break-all">
                  office@vollmer-objektmoebel.com
                </a>
              </div>
              <p className="text-sm text-muted-foreground">USt-IdNr.: DE123513601</p>
            </div>
            <div className="flex justify-center">
              <LocalImg
                file="81b6c4_12ffe13a374840cd9c583630babbb08d~mv2_d_3480_3108_s_4_2.jpg"
                alt="Maurice Vollmer, Schreiner und Küchenbauer, Gründer von Vollmer Objektmöbel in Erftstadt"
                className="shadow-lg max-w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
