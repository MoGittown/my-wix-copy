import type { ReactNode } from "react";

export type ComparisonRow = {
  criterion: string;
  cells: ReactNode[];
};

type Props = {
  headers: string[];
  rows: ComparisonRow[];
  caption?: string;
};

/** Semantische HTML-Tabelle für Ratgeber-Vergleiche (ohne Card-Styling). */
const ComparisonTable = ({ headers, rows, caption }: Props) => (
  <div className="overflow-x-auto my-8">
    <table className="w-full min-w-[36rem] border-collapse font-serif text-sm md:text-base">
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <thead>
        <tr className="bg-secondary">
          <th
            scope="col"
            className="border border-border text-left font-display font-normal p-3 align-bottom"
          >
            Kriterium
          </th>
          {headers.map((h) => (
            <th
              key={h}
              scope="col"
              className="border border-border text-left font-display font-normal p-3 align-bottom"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.criterion}>
            <th
              scope="row"
              className="border border-border text-left font-display font-normal p-3 bg-muted/20 align-top"
            >
              {row.criterion}
            </th>
            {row.cells.map((cell, i) => (
              <td key={i} className="border border-border p-3 align-top text-muted-foreground">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ComparisonTable;
