"""Run from backend/: python evaluate.py   (needs .env and the API key)."""
import json, os, re
import numpy as np
import main

Q = json.load(open("test_questions.json", encoding="utf-8"))
ids, vecs = main.index()
qv = main.embed([x["q"] for x in Q])
low = float(os.getenv("MIN_SCORE", "0.45"))

def ranked(scores):
    best = {}
    for i, s in zip(ids, scores):
        best[i] = max(best.get(i, -1), float(s))
    return sorted(best.items(), key=lambda x: -x[1])

# Keyword baseline: word overlap with English text only (cannot match across languages)
tok = lambda s: set(re.findall(r"[a-z]+", s.lower()))
kw_docs = [tok(e["text"]["en"]["title"] + " " + e["text"]["en"]["problem"]) for e in main.ENTRIES]
def kw_rank(q):
    t = tok(q)
    sc = [(i, len(t & d)) for i, d in enumerate(kw_docs)]
    return sorted(sc, key=lambda x: -x[1])

n = t1 = t3 = k1 = k3 = off = off_ok = 0
misses = []
for x, v in zip(Q, qv):
    r = ranked(vecs @ v)
    if x["a"] is None:
        off += 1
        off_ok += r[0][1] < low
        continue
    n += 1
    top = [main.ENTRIES[i]["id"] for i, _ in r[:3]]
    t1 += top[0] == x["a"]; t3 += x["a"] in top
    if x["a"] not in top: misses.append((x["q"], x["a"], top))
    kr = [main.ENTRIES[i]["id"] for i, s in kw_rank(x["q"])[:3] if s > 0]
    k1 += bool(kr) and kr[0] == x["a"]; k3 += x["a"] in kr

print(f"Questions with an answer: {n}")
print(f"Embedding  top-1: {t1}/{n} = {t1/n:.0%}   top-3: {t3}/{n} = {t3/n:.0%}")
print(f"Keyword    top-1: {k1}/{n} = {k1/n:.0%}   top-3: {k3}/{n} = {k3/n:.0%}")
print(f"Off-topic correctly returned no match (MIN_SCORE={low}): {off_ok}/{off}")
for m in misses: print("MISS:", m)
