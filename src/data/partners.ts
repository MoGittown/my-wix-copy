/**
 * Partner-Marken aus dem bestehenden Logo-Banner der Homepage.
 * Nur diese Marken verwenden — keine zusätzlichen erfinden.
 */
export type PartnerBrand = {
  name: string;
  /** Original-Wix-Dateiname → lokal über localImages */
  file: string;
  /** Beschreibendes Alt für Logo-Darstellung */
  alt: string;
};

export const partnerBrands: PartnerBrand[] = [
  {
    name: "Nobilia",
    file: "81b6c4_27dd97ac85394ead87eea5e95abd3a3b~mv2.jpg",
    alt: "Logo Nobilia — Küchenhersteller, Partner von Vollmer Objektmöbel",
  },
  {
    name: "Häcker",
    file: "81b6c4_dc784e7a8ada4debbe68f46e1ea2c2d6~mv2.jpg",
    alt: "Logo Häcker Küchen — Partner von Vollmer Objektmöbel",
  },
  {
    name: "Naber",
    file: "81b6c4_da4bff6f67124dedaea97564f4c45cc2~mv2.jpg",
    alt: "Logo Naber — Küchenzubehör-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Siemens",
    file: "81b6c4_fd19d21d6cd14559bd179107b610eda8~mv2.jpg",
    alt: "Logo Siemens Hausgeräte — Einbaugeräte-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Miele",
    file: "81b6c4_85dd458999924388bfb78dac3cfdcb7a~mv2.jpg",
    alt: "Logo Miele — Einbaugeräte-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Neff",
    file: "81b6c4_38a756a0e4574fb3b06d30229c86ee73~mv2.jpg",
    alt: "Logo NEFF — Einbaugeräte-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Amica",
    file: "81b6c4_8589b1fe154c48fcb5b38b9ac624567c~mv2.jpg",
    alt: "Logo Amica — Hausgeräte-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Berbel",
    file: "81b6c4_69c05082ee8b4d35b8eda4fb685416a3~mv2.jpg",
    alt: "Logo Berbel — Dunstabzug-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Blanco",
    file: "81b6c4_105b35c5ed5f4dae95fa0a831e4ced62~mv2.jpg",
    alt: "Logo Blanco — Spülen- und Armaturen-Partner von Vollmer Objektmöbel",
  },
  {
    name: "Horatec",
    file: "81b6c4_f1314268081444f9a8af92b988dca75a~mv2.jpg",
    alt: "Logo Horatec — Küchenpartner von Vollmer Objektmöbel",
  },
  {
    name: "Stengel",
    file: "81b6c4_232be34fa32d44a6bbb452aeab015b4d~mv2.jpg",
    alt: "Logo Stengel — Küchenpartner von Vollmer Objektmöbel",
  },
  {
    name: "Priess",
    file: "81b6c4_f8565afcc4b84abba67dce187a846844~mv2.jpg",
    alt: "Logo Priess — Küchenpartner von Vollmer Objektmöbel",
  },
  {
    name: "Quooker",
    file: "81b6c4_146afba9c83141bea2b8a6f7e58d2c1b~mv2.jpg",
    alt: "Logo Quooker — Heißwasserhahn-Partner von Vollmer Objektmöbel",
  },
];
