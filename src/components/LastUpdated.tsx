import { formatDateDe, getPageDates } from "@/data/pageDates";

type Props = {
  path: string;
  className?: string;
};

/** Sichtbarer Freshness-Hinweis; Datum aus src/data/pageDates.ts */
const LastUpdated = ({ path, className = "" }: Props) => {
  const dates = getPageDates(path);
  if (!dates) return null;
  return (
    <p
      className={`font-serif text-sm text-muted-foreground ${className}`.trim()}
      data-page-modified={dates.modified}
    >
      Zuletzt aktualisiert: <time dateTime={dates.modified}>{formatDateDe(dates.modified)}</time>
    </p>
  );
};

export default LastUpdated;
