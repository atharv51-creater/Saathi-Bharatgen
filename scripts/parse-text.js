import fs from "fs";
import path from "path";

const input = process.argv[2] || "new-guides.txt";
const text = fs.readFileSync(input, "utf8");

// Split into items: match lines like "Title: Solution" or "Problem text Solution"
// Your format: "Staircases without ramps: Use portable folding..."
const lines = text.split("\n");
const entries = [];
let currentSection = "home";
const catMap = {
  "mobility": "home", "visual": "outside", "hearing": "outside", "speech": "outside",
  "cognitive": "outside", "daily living": "home", "transportation": "outside",
  "education": "study", "workplace": "study", "healthcare": "bank", "digital access": "bank", "social inclusion": "bank"
};

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  // Skip section headers
  if (/^\d+\.\s/.test(trimmed) && !/:$/.test(trimmed)) {
    const key = trimmed.split(".")[1].split("(")[0].trim().toLowerCase();
    currentSection = catMap[key] || "home";
    continue;
  }
  // Match "Title: Problem - Solution" or "Title: Solution"
  const m = trimmed.match(/^(.+?):\s*(.+)$/);
  if (!m) continue;
  const title = m[1].trim();
  const rest = m[2].trim();
  // Split problem/solution if " - " present
  let problem = "", solution = rest;
  if (rest.includes(" - ")) {
    const parts = rest.split(" - ");
    problem = parts[0].trim();
    solution = parts.slice(1).join(" - ").trim();
  } else {
    problem = title; // use title as problem if no separate problem
  }
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g,"-").replace(/^-|-$/g,"").slice(0,50);
  if (!id) continue;
  entries.push({
    id,
    category: currentSection,
    source: "Community-sourced assistive guide",
    checked: false,
    text: {
      en: { title, problem, steps: solution, aids: "", say: "" },
      hi: { title, problem, steps: solution, aids: "", say: "" },
      mr: { title, problem, steps: solution, aids: "", say: "" }
    }
  });
}

console.log(`Parsed ${entries.length} entries from ${input}`);
fs.writeFileSync("parsed-guides.json", JSON.stringify(entries, null, 2) + "\n");
