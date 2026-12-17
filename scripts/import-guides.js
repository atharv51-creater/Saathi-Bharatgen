import fs from "fs";
import path from "path";

const __dirname = path.dirname(path.resolve());
const dataDir = path.join(__dirname, "data");
const entriesPath = path.join(dataDir, "entries.json");
const inputPath = path.join(__dirname, "new-guides.json");

const entries = JSON.parse(fs.readFileSync(entriesPath, "utf8"));
const newGuides = JSON.parse(fs.readFileSync(inputPath, "utf8"));

const existingIds = new Set(entries.map((e) => e.id));
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

const categories = ["home", "outside", "bank", "study"];

let added = 0;
for (const g of newGuides) {
  const id = slug(g.problem || g.title || "");
  if (!id || existingIds.has(id)) continue;
  const category = g.category || "home";
  const en = {
    title: g.title || g.problem || "",
    problem: g.problem || "",
    steps: g.steps || g.solution || "",
    aids: g.aids || "",
    say: g.say || "",
  };
  entries.push({
    id,
    category,
    source: g.source || "Community-sourced assistive guide",
    checked: false,
    text: { en, hi: en, mr: en },
  });
  existingIds.add(id);
  added++;
}

fs.writeFileSync(entriesPath, JSON.stringify(entries, null, 2) + "\n");
console.log(`Added ${added} new entries. Total: ${entries.length}`);
