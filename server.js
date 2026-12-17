import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { SUPPORTED_LANGUAGES } from "./frontend/src/languages.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENTRIES = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "entries.json"), "utf-8")
);

const app = express();
app.use(express.json());

let CACHE = null;
let PARAM_DISABLED = false;

function hasParamConfig() {
  return Boolean(
    !PARAM_DISABLED &&
      process.env.PARAM_API_URL &&
      process.env.PARAM_API_KEY &&
      process.env.PARAM_MODEL
  );
}

function normalize(vec) {
  let sumSq = 0;
  for (let i = 0; i < vec.length; i++) sumSq += vec[i] * vec[i];
  const norm = Math.sqrt(sumSq) || 1;
  return vec.map((v) => v / norm);
}

function dot(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

async function embed(texts, batch = 64) {
  const out = [];
  for (let k = 0; k < texts.length; k += batch) {
    const r = await fetch(process.env.PARAM_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.PARAM_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.PARAM_MODEL,
        input: texts.slice(k, k + batch)
      }),
      signal: AbortSignal.timeout(60000)
    });
    if (!r.ok) {
      if (r.status === 401 || r.status === 403 || r.status === 404) {
        PARAM_DISABLED = true;
      }
      throw new Error(`Embedding API HTTP ${r.status}`);
    }
    const data = await r.json();
    if (!Array.isArray(data?.data)) {
      throw new Error("Invalid embedding response format");
    }
    for (const d of data.data) {
      out.push(normalize(d.embedding));
    }
  }
  return out;
}

async function getEmbeddingIndex() {
  if (!CACHE) {
    const rows = [];
    ENTRIES.forEach((e, i) => {
      for (const t of Object.values(e.text)) {
        rows.push([i, `${t.title}. ${t.problem}`]);
      }
    });
    const vecs = await embed(rows.map(([, s]) => s));
    CACHE = {
      ids: rows.map(([i]) => i),
      vecs
    };
  }
  return CACHE;
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/overview", (_req, res) => {
  const catCounts = { home: 0, outside: 0, bank: 0, study: 0 };
  let checkedCount = 0;
  for (const e of ENTRIES) {
    if (catCounts[e.category] !== undefined) {
      catCounts[e.category] += 1;
    }
    if (e.checked) checkedCount += 1;
  }
  const total = ENTRIES.length || 1;
  const categories = Object.entries(catCounts).map(([id, count]) => ({
    id,
    count,
    percentage: Math.round((count / total) * 100)
  }));
  res.json({
    totalGuides: ENTRIES.length,
    languages: SUPPORTED_LANGUAGES.map((l) => l.code),
    supportedLanguages: SUPPORTED_LANGUAGES,
    indexedLanguages: ["en", "hi", "mr"],
    totalLocalizedItems: ENTRIES.length * 3,
    checkedCount,
    categories,
    entries: ENTRIES
  });
});

app.post("/search", async (req, res) => {
  const { q, category = "", lang = "en" } = req.body || {};
  if (typeof q !== "string" || q.length < 2 || q.length > 300) {
    return res.status(422).json({ detail: "Query q must be 2 to 300 characters." });
  }

  let ids;
  let scores;

  if (!hasParamConfig()) {
    return res.status(503).json({ detail: "PARAM embedding API not configured. Set PARAM_API_URL, PARAM_API_KEY, PARAM_MODEL." });
  }

  try {
    const idx = await getEmbeddingIndex();
    const [qVec] = await embed([q]);
    ids = idx.ids;
    scores = idx.vecs.map((v) => dot(v, qVec));
  } catch {
    return res.status(502).json({ detail: "PARAM embedding API unavailable. Try again later." });
  }

  const best = new Map();
  for (let idx = 0; idx < ids.length; idx++) {
    const entryIndex = ids[idx];
    const s = scores[idx];
    if (!category || ENTRIES[entryIndex].category === category) {
      const prev = best.has(entryIndex) ? best.get(entryIndex) : -1;
      if (s > prev) best.set(entryIndex, Number(s));
    }
  }

  const top = [...best.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const low = process.env.MIN_SCORE ? parseFloat(process.env.MIN_SCORE) : 0.45;

  const results = top
    .filter(([, s]) => s >= low)
    .map(([i, s]) => {
      const entry = ENTRIES[i];
      const hasDirectLang = Boolean(entry.text[lang]);
      const localized = entry.text[lang] || entry.text.en;
      return {
        id: entry.id,
        category: entry.category,
        score: Math.round(s * 1000) / 1000,
        source: entry.source,
        checked: entry.checked,
        returnedLang: hasDirectLang ? lang : "en",
        ...localized
      };
    });

  res.json(results);
});

async function startServer() {
  const port = Number(process.env.PORT || 3000);
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      configFile: path.join(__dirname, "vite.config.js"),
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Saathi server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
