import dotenv from "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const entriesPath = path.join(projectRoot, "data", "entries.json");
const entries = JSON.parse(fs.readFileSync(entriesPath, "utf8"));

const API_URL = process.env.PARAM_API_URL;
const API_KEY = process.env.PARAM_API_KEY;
const MODEL = process.env.PARAM_MODEL;

if (!API_KEY) {
  console.error("PARAM_API_KEY not set in .env");
  process.exit(1);
}

function buildPrompt(item) {
  return `Translate the following assistive guide into Hindi (hi) and Marathi (mr). Return ONLY valid JSON with keys "hi" and "mr", each containing "title", "problem", and "steps". Do not add any explanation.

English:
Title: ${item.title}
Problem: ${item.problem}
Steps: ${item.steps}`;
}

async function translateText(prompt) {
  const body = {
    model: MODEL || "param-llm",
    messages: [
      { role: "system", content: "You are a professional translator fluent in English, Hindi, and Marathi. Return only valid JSON." },
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
    response_format: { type: "json_object" }
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60000)
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`API HTTP ${res.status}: ${txt.slice(0, 200)}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("No translation content in response");
  return JSON.parse(content);
}

const toTranslate = entries.filter(
  (e) =>
    e.source === "Community-sourced assistive guide" &&
    e.text.hi.title === e.text.en.title &&
    e.text.hi.problem === e.text.en.problem &&
    e.text.hi.steps === e.text.en.steps
);

console.log(`Found ${toTranslate.length} entries to translate`);

let done = 0;
for (const e of toTranslate) {
  try {
    const translations = await translateText(buildPrompt(e.text.en));
    const hi = translations.hi || {};
    const mr = translations.mr || {};
    e.text.hi = {
      title: hi.title || e.text.en.title,
      problem: hi.problem || e.text.en.problem,
      steps: hi.steps || e.text.en.steps,
      aids: e.text.en.aids,
      say: e.text.en.say
    };
    e.text.mr = {
      title: mr.title || e.text.en.title,
      problem: mr.problem || e.text.en.problem,
      steps: mr.steps || e.text.en.steps,
      aids: e.text.en.aids,
      say: e.text.en.say
    };
    done++;
    if (done % 25 === 0) {
      console.log(`Translated ${done}/${toTranslate.length}...`);
      fs.writeFileSync(entriesPath, JSON.stringify(entries, null, 2) + "\n");
    }
    // small delay to avoid rate limiting
    await new Promise((r) => setTimeout(r, 200));
  } catch (err) {
    console.error(`Failed to translate "${e.id}":`, err.message);
  }
}

fs.writeFileSync(entriesPath, JSON.stringify(entries, null, 2) + "\n");
console.log(`\nDone. Translated ${done}/${toTranslate.length} entries.`);
