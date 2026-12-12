#!/usr/bin/env node
/**
 * Alphabet Google Suggest research (de/de). Rate-limited politely.
 * Writes docs/seo/autocomplete-<date>.json
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const seeds = [
  "praxiseinrichtung",
  "praxiseinrichtung köln",
  "büroeinrichtung",
  "teeküche",
  "teeküche büro",
  "stahlküche",
  "edelstahlküche gewerbe",
  "einbauküche erftstadt",
  "küchenmontage",
  "objektmöbel",
  "coworking einrichtung",
];

const letters = ["", ..."abcdefghijklmnopqrstuvwxyz".split("")];
const delayMs = 180;
const date = new Date().toISOString().slice(0, 10);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function suggest(q) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "VollmerObjektmoebelSEOResearch/1.0 (+https://vollmer-objektmoebel.com/; polite autocomplete research)",
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${q}`);
  }
  const data = await res.json();
  // Firefox client: [query, [suggestions...]]
  return Array.isArray(data?.[1]) ? data[1] : [];
}

async function main() {
  const results = {
    fetchedAt: new Date().toISOString(),
    source: "https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de",
    seeds,
    queries: {},
  };

  let i = 0;
  const total = seeds.length * letters.length;
  for (const seed of seeds) {
    results.queries[seed] = {};
    for (const letter of letters) {
      const q = letter ? `${seed} ${letter}` : seed;
      i += 1;
      process.stdout.write(`[${i}/${total}] ${q}\n`);
      try {
        const suggestions = await suggest(q);
        results.queries[seed][q] = suggestions;
      } catch (err) {
        results.queries[seed][q] = { error: String(err?.message || err) };
        console.error("ERR", q, err);
        await sleep(1000);
      }
      await sleep(delayMs);
    }
  }

  // Flatten unique suggestions
  const flat = new Set();
  for (const seed of seeds) {
    for (const suggestions of Object.values(results.queries[seed])) {
      if (Array.isArray(suggestions)) {
        for (const s of suggestions) flat.add(s);
      }
    }
  }
  results.uniqueSuggestions = [...flat].sort((a, b) => a.localeCompare(b, "de"));

  await mkdir(join(root, "docs/seo"), { recursive: true });
  const outPath = join(root, "docs/seo", `autocomplete-${date}.json`);
  await writeFile(outPath, JSON.stringify(results, null, 2), "utf8");
  console.log(`Wrote ${outPath} (${results.uniqueSuggestions.length} unique)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
