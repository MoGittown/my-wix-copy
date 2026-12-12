import { Link } from "react-router-dom";

type Props = {
  serviceLabel: string;
  serviceTo: string;
  extraLinks?: { label: string; to: string }[];
};

/** Kurzer, zurückhaltender Orts-/Leistungs-Hinweis ohne Verkaufston. */
const RatgeberLocalNote = ({ serviceLabel, serviceTo, extraLinks = [] }: Props) => (
  <p className="font-serif text-sm text-muted-foreground mt-10 pt-6 border-t border-border leading-relaxed">
    Vollmer Objektmöbel plant und montiert passende Lösungen in Erftstadt, im Rhein-Erft-Kreis sowie in
    Köln und Bonn. Mehr zu{" "}
    <Link to={serviceTo} className="text-primary hover:underline">
      {serviceLabel}
    </Link>
    {extraLinks.map((l) => (
      <span key={l.to}>
        {" · "}
        <Link to={l.to} className="text-primary hover:underline">
          {l.label}
        </Link>
      </span>
    ))}
    {" · "}
    <Link to="/kontakt" className="text-primary hover:underline">
      Beratungstermin anfragen
    </Link>
    .
  </p>
);

export default RatgeberLocalNote;
