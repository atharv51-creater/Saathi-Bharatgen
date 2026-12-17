import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import b01 from "./batch_01_home_a.mjs";
import b02 from "./batch_02_home_b.mjs";
import b03 from "./batch_03_home_outside.mjs";
import b04 from "./batch_04_outside_a.mjs";
import b05 from "./batch_05_outside_b.mjs";
import b06 from "./batch_06_bank_a.mjs";
import b07 from "./batch_07_bank_b.mjs";
import b08 from "./batch_08_bank_study.mjs";
import b09 from "./batch_09_study_a.mjs";
import b10 from "./batch_10_study_b.mjs";
import b11 from "./batch_11_study_c.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const entriesPath = path.join(rootDir, "data", "entries.json");

const original = JSON.parse(fs.readFileSync(entriesPath, "utf-8"));
const added = [
  ...b01,
  ...b02,
  ...b03,
  ...b04,
  ...b05,
  ...b06,
  ...b07,
  ...b08,
  ...b09,
  ...b10,
  ...b11
];

console.log("Original count:", original.length);
console.log("New guides count:", added.length);

const combined = [...original, ...added];

// Strict validation
const ids = new Set();
const enTitles = new Set();
const cats = { home: 0, outside: 0, bank: 0, study: 0 };
const requiredLangs = ["en", "hi", "mr"];
const requiredFields = ["title", "problem", "steps", "aids", "say"];

for (const item of combined) {
  if (!item.id || ids.has(item.id)) {
    throw new Error(`Duplicate or missing ID: ${item.id}`);
  }
  ids.add(item.id);

  if (cats[item.category] === undefined) {
    throw new Error(`Invalid category for ${item.id}: ${item.category}`);
  }
  cats[item.category] += 1;

  for (const lang of requiredLangs) {
    const t = item.text?.[lang];
    if (!t) throw new Error(`Missing lang ${lang} in ${item.id}`);
    for (const f of requiredFields) {
      if (typeof t[f] !== "string" || !t[f].trim()) {
        throw new Error(`Missing field ${lang}.${f} in ${item.id}`);
      }
    }
  }

  const normTitle = item.text.en.title.trim().toLowerCase();
  if (enTitles.has(normTitle)) {
    throw new Error(`Duplicate English title in ${item.id}: ${normTitle}`);
  }
  enTitles.add(normTitle);
}

console.log("Total combined:", combined.length);
console.log("Categories:", cats);

if (original.length !== 40 || added.length !== 500 || combined.length !== 540) {
  throw new Error(`Expected 40 + 500 = 540, got ${original.length} + ${added.length} = ${combined.length}`);
}

fs.writeFileSync(entriesPath, JSON.stringify(combined, null, 2) + "\n", "utf-8");
console.log("Successfully merged and validated 540 guides into data/entries.json");
