import os, json
import numpy as np, requests
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()
app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                   allow_methods=["*"], allow_headers=["*"])
with open("entries.json", encoding="utf-8") as f:
    ENTRIES = json.load(f)
CACHE = None

def embed(texts, batch=32):
    """The ONLY model call. Adjust body/response to match the BharatGen API email."""
    out = []
    for k in range(0, len(texts), batch):
        r = requests.post(os.environ["PARAM_API_URL"],
            headers={"Authorization": f"Bearer {os.environ['PARAM_API_KEY']}"},
            json={"model": os.environ["PARAM_MODEL"], "input": texts[k:k + batch]}, timeout=60)
        r.raise_for_status()
        out += [d["embedding"] for d in r.json()["data"]]
    v = np.array(out, dtype=float)
    return v / np.linalg.norm(v, axis=1, keepdims=True)

def index():
    global CACHE
    if CACHE is None:
        rows = [(i, f"{t['title']}. {t['problem']}") for i, e in enumerate(ENTRIES)
                for t in e["text"].values()]
        CACHE = ([i for i, _ in rows], embed([s for _, s in rows]))
    return CACHE

class Query(BaseModel):
    q: str = Field(min_length=2, max_length=300)
    category: str = ""
    lang: str = "en"

@app.post("/search")
def search(body: Query):
    ids, vecs = index()
    scores = vecs @ embed([body.q])[0]
    best = {}
    for i, s in zip(ids, scores):
        if not body.category or ENTRIES[i]["category"] == body.category:
            best[i] = max(best.get(i, -1), float(s))
    top = sorted(best.items(), key=lambda x: -x[1])[:3]
    low = float(os.getenv("MIN_SCORE", "0.45"))
    return [{"id": ENTRIES[i]["id"], "score": round(s, 3), "source": ENTRIES[i]["source"],
             **ENTRIES[i]["text"].get(body.lang, ENTRIES[i]["text"]["en"])}
            for i, s in top if s >= low]
