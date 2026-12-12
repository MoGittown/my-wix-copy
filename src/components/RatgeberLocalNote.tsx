import { Link } from "react-router-dom";

type Props = {
  serviceLabel: string;
  serviceTo: string;
};

/** Kurzer, zurückhaltender Orts-/Leistungs-Hinweis ohne Verkaufston. */
const RatgeberLocalNote = ({ serviceLabel, serviceTo }: Props) => (
  <p className="font-serif text-sm text-muted-foreground mt-10 pt-6 border-t border-border leading-relaxed">
    Vollmer Objektmöbel plant und montiert passende Lösungen in Erftstadt, im Rhein-Erft-Kreis sowie in
    Köln und Bonn. Mehr zu{" "}
    <Link to={serviceTo} className="text-primary hover:underline">
      {serviceLabel}
    </Link>{" "}
    oder{" "}
    <Link to="/kontakt" className="text-primary hover:underline">
      Kontakt
    </Link>
    .
  </p>
);

export default RatgeberLocalNote;
