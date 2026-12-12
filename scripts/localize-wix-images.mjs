/**
 * Downloads Wix CDN images into public/images as compressed WebP (+ JPEG fallback).
 * Target: max edge 1400px (content) / 600px (logos), <200 KB webp where possible.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import sharp from "sharp";

const OUT = resolve("public/images");
const RAW = resolve("scripts/tmp-images/raw");
mkdirSync(OUT, { recursive: true });
mkdirSync(RAW, { recursive: true });

/** Descriptive German kebab-case names keyed by original Wix filename */
const NAMES = {
  // Homepage portfolio
  "81b6c4_a39ec49f754b4e87871417e45a09abf3~mv2_d_5760_3840_s_4_2.jpeg": "objektmoebel-coworking-lounge",
  "81b6c4_19e898634e5d4d6e998c6ef5bdc52841~mv2_d_3477_2332_s_2.jpeg": "praxiseinrichtung-empfang-wartezone",
  "81b6c4_46a9aebeb77d41c0b2871d3465386966~mv2_d_3500_2625_s_4_2.jpeg": "einbaukueche-modern-kuechenstudio",
  "81b6c4_f6d1c59b161d4864abf8d1cbf3735b70~mv2_d_4500_3000_s_4_2.jpeg": "projektbegleitung-baustelle-montage",
  // Portrait / Unternehmen
  "81b6c4_12ffe13a374840cd9c583630babbb08d~mv2_d_3480_3108_s_4_2.jpg": "maurice-vollmer-portrait",
  "81b6c4_f6091a239a244506abda8c64f9469116~mv2.jpg": "unternehmen-moderne-einbaukueche",
  // Service extras
  "81b6c4_fc0c64b0444540659460b3d56d09bfb4~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-theke-arbeitsplatte",
  "81b6c4_1eefbab6cc074d468b27bed68d898a1e~mv2.jpg": "klinik-empfangsbereich-hell",
  "81b6c4_892b027834a94efdab23ef8343158d8c~mv2_d_4000_3000_s_4_2.jpg": "business-club-coworking-teekueche",
  "81b6c4_4a6f00f080fe47e4b9cd83d387ef5bca~mv2_d_3000_4000_s_4_2.jpg": "business-club-lounge-moebel",
  "81b6c4_92e92c169bba4c9bb0086c284f135594~mv2_d_4000_3000_s_4_2.jpg": "teekueche-quooker-arbeitsplatte",
  "81b6c4_eb2215591c3b41ea98020f9561599b18~mv2_d_4000_3000_s_4_2.jpg": "wohnkueche-nussbaum-naturstein",
  // Partner logos
  "81b6c4_27dd97ac85394ead87eea5e95abd3a3b~mv2.jpg": "partner-logo-nobilia",
  "81b6c4_dc784e7a8ada4debbe68f46e1ea2c2d6~mv2.jpg": "partner-logo-haecker",
  "81b6c4_da4bff6f67124dedaea97564f4c45cc2~mv2.jpg": "partner-logo-naber",
  "81b6c4_fd19d21d6cd14559bd179107b610eda8~mv2.jpg": "partner-logo-siemens",
  "81b6c4_85dd458999924388bfb78dac3cfdcb7a~mv2.jpg": "partner-logo-miele",
  "81b6c4_38a756a0e4574fb3b06d30229c86ee73~mv2.jpg": "partner-logo-neff",
  "81b6c4_8589b1fe154c48fcb5b38b9ac624567c~mv2.jpg": "partner-logo-amica",
  "81b6c4_69c05082ee8b4d35b8eda4fb685416a3~mv2.jpg": "partner-logo-berbel",
  "81b6c4_105b35c5ed5f4dae95fa0a831e4ced62~mv2.jpg": "partner-logo-blanco",
  "81b6c4_f1314268081444f9a8af92b988dca75a~mv2.jpg": "partner-logo-horatec",
  "81b6c4_232be34fa32d44a6bbb452aeab015b4d~mv2.jpg": "partner-logo-stengel",
  "81b6c4_f8565afcc4b84abba67dce187a846844~mv2.jpg": "partner-logo-priess",
  "81b6c4_146afba9c83141bea2b8a6f7e58d2c1b~mv2.jpg": "partner-logo-quooker",
  // Wohnküche gallery
  "81b6c4_2f2ad643a8dc4b67ad2b826da8068cbf~mv2_d_3000_4000_s_4_2.jpg": "wohnkueche-nussbaum-detail-front",
  "81b6c4_25f240abdfa84ba7a15bd0238d7794f2~mv2_d_3000_4000_s_4_2.jpg": "wohnkueche-kochinsel-sitzbereich",
  "81b6c4_bbcdaaf76e3e4444bd01bf9d07198c1f~mv2_d_4000_3000_s_4_2.jpg": "wohnkueche-spiegel-rueckwand",
  "81b6c4_ed24787bfe344b608890522d628a0e31~mv2_d_4000_3000_s_4_2.jpg": "wohnkueche-miele-einbaugeraete",
  "81b6c4_51dedc99c64c4b4c8d0c9be54d11bd95~mv2_d_3000_4000_s_4_2.jpg": "wohnkueche-hochschraenke",
  "81b6c4_d58b0ad049e649d4b2307e2467193bc9~mv2_d_5184_3456_s_4_2.jpg": "wohnkueche-gesamtansicht",
  "81b6c4_c184ba2d66354f08b4428b9739af0cc4~mv2_d_4000_3000_s_4_2.jpg": "wohnkueche-arbeitsbereich-naturstein",
  "81b6c4_c640fa2de53a4dcaadc4ee8c1059ca39~mv2_d_4000_3000_s_4_2.jpg": "wohnkueche-kochinsel-nussbaum",
  "81b6c4_691da7e0125a46d897b9e07a4beda022~mv2_d_5184_3456_s_4_2.jpg": "wohnkueche-kochinsel-spiegel",
  // Business club
  "81b6c4_156a8328aafd4150b82add6e9af52f80~mv2_d_4000_3000_s_4_2.jpg": "coworking-freistehende-objektkueche",
  "81b6c4_c77f29df7e134982985de7e1264c4d52~mv2_d_3000_4000_s_4_2.jpg": "coworking-meeting-booth-sitznische",
  "81b6c4_76515557d65848fcaedc4be16c997499~mv2.jpg": "regus-teekueche-sitzgelegenheiten",
  "81b6c4_604a7ba770ea42c3aabb5dba727e92ec~mv2.jpg": "business-club-lounge-ansicht",
  "81b6c4_7ea1206275554cc2894ad32fc4bb7b8b~mv2_d_4000_3000_s_4_2.jpg": "coworking-area-gesamtansicht",
  "81b6c4_0a8769fd016549f8936778dd912e5269~mv2_d_3000_4000_s_4_2.jpg": "coworking-meeting-bereich",
  "81b6c4_22cc564685fd470a9cc20014d1212b68~mv2_d_3000_4000_s_4_2.jpg": "coworking-stauraum-funktionsmoebel",
  "81b6c4_81de8cfc6a6d41b2873fcdadcfa991c9~mv2_d_4000_3000_s_4_2.jpg": "business-club-lounge-bereich",
  "81b6c4_0238604f00514fa59fc7e6b1a70c30f0~mv2_d_4000_3000_s_4_2.jpg": "business-club-arbeits-meeting-zone",
  "81b6c4_6815eef64a7c4e4ba15f2adbd525d864~mv2_d_4000_3000_s_4_2.jpg": "coworking-teekueche-detail",
  "81b6c4_3ab774a5a9224a12a6c96fc42afcd9b6~mv2_d_4000_3000_s_4_2.jpg": "coworking-objektmoebel-holz-metall",
  "81b6c4_6e1d76128f274ed2a05630ababf6498d~mv2_d_4000_3000_s_4_2.jpg": "business-club-kueche-lounge",
  // Büroküche
  "81b6c4_89b2c22e3b1d491c9e8ccda4d09cfd13~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-stehtheke-team",
  "81b6c4_c022f31cee44483cafadb3bb4ec1bf01~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-spuele-arbeitsbereich",
  "81b6c4_dccf936686cc4fdd818802174994fb90~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-theke-gesamtansicht",
  "81b6c4_ad8bbad699b741e3840267505b6de92d~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-helle-unterschraenke",
  "81b6c4_24588f9d5b73441f84894766940d1c10~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-theke-weitere-ansicht",
  "81b6c4_23c6c6a9c6fb4095b0885625d8fe5aaa~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-hochschraenke",
  "81b6c4_0f287b665f7d4f73b4cea3fbb43c6390~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-thekenbereich",
  "81b6c4_3766e40213de4e48b7336ed86c781919~mv2_d_4000_3000_s_4_2.jpg": "buerokueche-montage-fertig",
  // Klinik
  "81b6c4_e6c75db583cb4643b94f6b05c7cad22b~mv2.jpg": "klinik-patientenzimmer",
  "81b6c4_5330a85313044a22a35f589fffe6d9ba~mv2.jpg": "klinik-stations-empfangstheke",
  "81b6c4_63a4c12a546c41a4b526acee42ab1ea6~mv2.jpg": "klinik-schwesternkueche",
  "81b6c4_ba3801080b4f4cbb82e89e39ae6d3830~mv2.jpg": "klinik-sitzfensterbank-flur",
  "81b6c4_5cf9a856d3894c30965e6d6d476ab0bc~mv2.jpg": "klinik-warte-empfangsbereich",
  "81b6c4_1c7141d7c7df4bfe80501017bbed376f~mv2.jpg": "klinik-patientenzimmer-ansicht",
  "81b6c4_2968278528db438385521d396a1fdcbc~mv2.jpg": "klinik-empfangstheke-station",
  "81b6c4_7083b53650794952bb2d37d2196fdf70~mv2.jpg": "klinik-fensterbank-sitzbank",
  "81b6c4_99089a99f46d4f4eb823a5ec720cd72e~mv2.jpg": "klinikflur-wandvertafelung",
  "81b6c4_d546329784654e2b9f1f6a5e61905401~mv2.jpg": "klinik-hygiene-oberflaechen",
  "81b6c4_41f90c51705e4c3cb68b8f1215c51fb7~mv2.jpg": "klinik-patientenzimmer-objektmoebel",
  "81b6c4_952772bddc0c43b891e083546c98d57a~mv2.jpg": "klinik-schwesternkueche-ansicht",
  "81b6c4_557c261dba4e457b9c85fd85ef640534~mv2.jpg": "klinik-empfang-wartezone",
  "81b6c4_0b72689a21e7431d954689dba8781048~mv2.jpg": "klinik-stauraum-arbeitsmoebel",
  "81b6c4_72db52912c2b40ddab2c20e714553dc1~mv2.jpg": "klinik-sitzfensterbank-wand",
  "81b6c4_1911939c8c4044c4bb6fabc5d30ec652~mv2.jpg": "klinik-patientenzimmer-funktional",
  "81b6c4_5d2dbb1024964f6ea43d839bccbb7b98~mv2.jpg": "klinik-empfangstheke-objekt",
  "81b6c4_6375af1c138d4cc3ae7f4e7e6186f49f~mv2.jpg": "klinik-schrank-arbeitsmoebel",
  "81b6c4_8a9bad6220024703b993530a788bf940~mv2.jpg": "klinik-flur-wartebereich",
  "81b6c4_0e62f3d378cb4c488301640f89a709ce~mv2.jpg": "klinik-wandvertafelung",
  "81b6c4_ada35c0ae26d4e7680e9e56b4b58e420~mv2.jpg": "klinik-patientenzimmer-ausstattung",
  "81b6c4_d0713e027e9f4f139abc2695377ba896~mv2.jpg": "klinik-stationsbereich-empfang",
  "81b6c4_c3b6c5c843a74523bf484046923ed782~mv2.jpg": "klinik-arbeitsplatz-theke",
  "81b6c4_ba58afcfef5045debe7de98bbeea4aff~mv2.jpg": "klinik-objekteinrichtung-gesamt",
};

const files = JSON.parse(readFileSync(resolve("scripts/tmp-images/wix-files.json"), "utf8"));
const LOGOS = new Set(Object.keys(NAMES).filter((k) => NAMES[k].startsWith("partner-logo-")));

async function download(file) {
  const url = `https://static.wixstatic.com/media/${file}`;
  const dest = join(RAW, file.replace(/[~/]/g, "_"));
  if (existsSync(dest) && readFileSync(dest).length > 1000) return dest;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${file}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  return dest;
}

async function processOne(file) {
  const name = NAMES[file] || `wix-${file.slice(0, 24).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  const isLogo = LOGOS.has(file) || name.startsWith("partner-logo-");
  const maxW = isLogo ? 480 : 1400;
  const qualityStart = isLogo ? 85 : 78;
  const rawPath = await download(file);
  const img = sharp(rawPath, { failOn: "none" }).rotate();
  const meta = await img.metadata();
  const webpPath = join(OUT, `${name}.webp`);
  const jpgPath = join(OUT, `${name}.jpg`);

  let quality = qualityStart;
  let webpBuf;
  for (; quality >= 50; quality -= 6) {
    webpBuf = await sharp(rawPath, { failOn: "none" })
      .rotate()
      .resize({ width: maxW, height: maxW, fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toBuffer();
    if (webpBuf.length <= 200 * 1024 || quality <= 50) break;
  }
  writeFileSync(webpPath, webpBuf);

  const jpgBuf = await sharp(rawPath, { failOn: "none" })
    .rotate()
    .resize({ width: maxW, height: maxW, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: Math.min(quality + 4, 82), mozjpeg: true })
    .toBuffer();
  writeFileSync(jpgPath, jpgBuf);

  const outMeta = await sharp(webpBuf).metadata();
  return {
    file,
    name,
    webp: `/images/${name}.webp`,
    jpg: `/images/${name}.jpg`,
    width: outMeta.width,
    height: outMeta.height,
    webpKb: Math.round(webpBuf.length / 1024),
    jpgKb: Math.round(jpgBuf.length / 1024),
    sourceW: meta.width,
    sourceH: meta.height,
  };
}

const manifest = {};
const results = [];
for (const file of files) {
  try {
    const r = await processOne(file);
    manifest[file] = r;
    results.push(r);
    console.log(`OK ${r.name}.webp ${r.webpKb}KB ${r.width}x${r.height}`);
  } catch (err) {
    console.error(`FAIL ${file}:`, err.message);
  }
}

writeFileSync(resolve("scripts/tmp-images/image-manifest.json"), JSON.stringify(manifest, null, 2));

// Generate TypeScript helper
const ts = `/** Auto-generated by scripts/localize-wix-images.mjs — do not edit by hand */
export type LocalImage = {
  webp: string;
  jpg: string;
  width: number;
  height: number;
  alt?: string;
};

const byWixFile: Record<string, LocalImage> = ${JSON.stringify(
  Object.fromEntries(
    Object.entries(manifest).map(([file, r]) => [
      file,
      { webp: r.webp, jpg: r.jpg, width: r.width, height: r.height },
    ])
  ),
  null,
  2
)};

/** Resolve a former Wix media filename to a local /images/* asset. */
export function localImage(file: string): LocalImage {
  const img = byWixFile[file];
  if (!img) {
    throw new Error(\`Missing localized image for \${file}\`);
  }
  return img;
}

export function localImageUrl(file: string, preferWebp = true): string {
  const img = localImage(file);
  return preferWebp ? img.webp : img.jpg;
}

export const imageManifest = byWixFile;
`;
writeFileSync(resolve("src/data/localImages.ts"), ts);
console.log(`\nDone: ${results.length}/${files.length} images → public/images + src/data/localImages.ts`);
console.log(
  `Avg webp: ${Math.round(results.reduce((s, r) => s + r.webpKb, 0) / results.length)} KB; over 200KB: ${results.filter((r) => r.webpKb > 200).length}`
);
