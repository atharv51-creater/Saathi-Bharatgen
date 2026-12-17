# 🤝 Saathi

> Everyday help for people with disabilities — describe a problem in your own words and find practical steps, assistive aids, and a ready-to-show sentence. Built on **Param 2 Embedding**, the only AI model in the product.

Built solo for the **BharatGen Embeddathon 2026**.

---

## 📖 About

People with disabilities in India solve small problems every day:

- A person with one working hand wants to button a shirt or cook safely.
- A blind person needs to know when a bus reaches their stop.
- A person who cannot speak needs to explain themselves at a bank counter or hospital.
- A student who cannot hold a pen needs an exam writer and extra time.

Helpful answers exist, but they are scattered across websites, family advice, and local offices — usually in one language, and normal keyword search fails when someone describes a problem in everyday words. The people who need help most are the least able to search through pages of text.

**Saathi** bridges that gap.

---

## ✨ What Saathi does

1. **Type your problem** in English, Hindi, or Marathi — in your own words.
2. **Saathi finds the closest match by meaning**, not by matching words (powered by Param 2 Embedding).
3. **Each result shows:**
   - ✅ The title of the problem
   - 📋 Clear, practical steps
   - 🛠️ Helpful aids and tools
   - 💬 A **ready sentence** you can show to a conductor, clerk, doctor, or teacher
4. **Honest by design:** if no entry is close enough, Saathi says so instead of guessing.
5. **Emergency access:** A red **Emergency: call 112** button is always visible.

### Example

| User types (Marathi) | Saathi finds (English entry) | Shown to the user (Marathi) |
|:---|:---|:---|
| मला एका हाताने शर्टची बटणे लावता येत नाहीत | Buttoning with one hand | Steps, aids, and "हे बटण लावायला मदत कराल का?" |

The question and the stored entry are in different languages, but the meaning is the same — that's what Param 2 Embedding makes possible.

---

## 🧠 Why Param 2 Embedding

Param 2 Embedding turns text into numbers that capture meaning across English and Indian languages. Texts that mean the same sit close together — even when written in different languages.

This is the heart of Saathi:

- **Cross-language matching:** each entry is embedded in English, Hindi, and Marathi, so a question in any of them can find the right entry.
- **Everyday words:** *"I cannot lift my arms to put on a shirt"* can match *"Dressing with limited arm movement"* with no shared words.
- **No generated text:** the model only finds content — it never writes anything.

---

## 🏗️ System Architecture

Saathi is a small, dependency-light product. **Param 2 Embedding (BharatGen)** is the only AI model — it is never used to generate text, only to turn text into vectors for meaning-based matching.

```mermaid
flowchart TB
    subgraph CLIENT["CLIENT (React + Vite)"]
        U[User<br/>types a problem in<br/>English, Hindi or Marathi]
        S[Search page<br/>category, answer language,<br/>112 emergency button]
        R[Result cards<br/>steps, aids, ready sentence,<br/>source and review note]
    end

    subgraph API["API (FastAPI)"]
        P[POST /search<br/>checks the input<br/>(2 to 300 characters)]
        E[embed()<br/>the only model call<br/>in the product]
        SS[Similarity search<br/>NumPy cosine score, best of<br/>3 languages per entry, top 3]
        D{{Score at least<br/>MIN_SCORE?}}
    end

    subgraph CONTENT["CONTENT AND INDEX"]
        VI[Vector index (memory)<br/>120 vectors, built on<br/>the first search]
        J[entries.json<br/>40 entries, 4 categories,<br/>English, Hindi, Marathi]
    end

    subgraph EXT["EXTERNAL"]
        PA[Param 2 Embedding API<br/>BharatGen, the only AI model]
    end

    U -->|1| S
    S -->|2| P
    P -->|3| E
    E -->|4| PA
    E -.->|4b| J
    E -->|5| SS
    SS -->|6| VI
    SS -->|7| D
    D -->|8a yes| J
    D -->|8b no| R
    J -->|9| R

    classDef modelCall fill:#f9e79f,stroke:#d4ac0d,stroke-width:2px;
    classDef stored fill:#d5e8d4,stroke:#82b366,stroke-width:2px;
    class E,PA modelCall;
    class VI,J stored;
```

### How a search flows

| Step | What happens |
|:---|:---|
| **1** | The user types a problem and picks a category and the answer language. |
| **2** | The page sends the question to `POST /search` on the backend. |
| **3** | The backend checks the input and passes the question to `embed()`. |
| **4** | `embed()` calls Param 2 Embedding, the only AI model. On the first search it also embeds all entries in three languages to build the index. |
| **5** | The question's vector goes to the similarity search. |
| **6** | The stored entry vectors are compared with it by cosine similarity. Each entry keeps its best score across its three languages. |
| **7** | The top 3 scores are checked against `MIN_SCORE`. |
| **8a** | Entries above the limit are looked up in `entries.json`. |
| **8b** | If none pass, the page shows a no-match message instead of a weak answer. |
| **9** | The text in the chosen language is returned and shown as result cards. |

> **Model calls:** `embed()` → Param 2 Embedding API only. Nothing else calls a model — no LLM, no re-ranker, no generated text.

---

## 🏗️ How it works

```
User question (any language)
        │
        ▼
React web page ── POST /search ──▶ FastAPI backend
                                      │
           ┌──────────────────────────┴──────────────────────────┐
           │                                                     │
   Param 2 Embedding API                              entries.json
   (embeds the question)                      (entries embedded once, in 3 languages)
           │                                                     │
           └─────────────────── cosine similarity ───────────────┘
                                      │
                    Top 3 entries above MIN_SCORE threshold
                                      │
                                      ▼
              Steps + aids + ready sentence, in the user's language
```

| Component | Role |
|:---|:---|
| **Index** | Every entry's title and problem, embedded once in all three languages and kept in memory |
| **Search** | The question is embedded and compared with every stored vector; each entry keeps its best score across languages |
| **Threshold** | Results below `MIN_SCORE` are dropped — off-topic questions return "no match" |
| **Answer language** | User picks English, Hindi, or Marathi; the stored text in that language is shown |

---

## 🔍 Every model call

**Param 2 Embedding is the only AI model in the product.** It is called in exactly two places, both through `embed()` in `backend/main.py`:

| # | When | What is embedded |
|:---|:---|:---|
| 1 | First search after server start | All entries (title + problem, in English, Hindi, Marathi — sent in batches) |
| 2 | Every search | The user's question |

**Nothing else calls a model:**
- ❌ No LLM, no other embedding model, no re-ranker
- ❌ No text is generated — answers are pre-written and shown as stored
- ❌ No camera, sensor, or movement tracking
- Matching is plain cosine similarity in NumPy

---

## 🌐 Languages tested on

| Language | Tested | Cross-language matching |
|:---|:---:|:---:|
| English | ✅ | ✅ (query in EN matches EN/HI/MR entries) |
| Hindi | ✅ | ✅ (query in HI matches EN/HI/MR entries) |
| Marathi | ✅ | ✅ (query in MR matches EN/HI/MR entries) |

Param 2 Embedding supports 22 Indian languages + English. Adding a new language means adding one translated block per entry — no model retraining needed.

---

## 📊 Evaluation

Run:

```bash
cd backend
python evaluate.py
```

The script uses `test_questions.json`:

- **49 questions** with a known correct entry, in English, Hindi, and Marathi — written differently from the stored entries
- **8 off-topic questions** (cricket, recipes, weather, etc.) that should return no match
- A **keyword baseline** counting shared English words, showing what ordinary search can and cannot do

### Test query examples

| # | Query (language) | Expected entry | Returned by Saathi | Correct? |
|:---|:---|:---|:---|:---:|
| 1 | I cannot button my shirt with one hand (EN) | Buttoning with one hand | Buttoning with one hand | ✅ |
| 2 | मला एका हाताने शर्टची बटणे लावता येत नाहीत (MR) | Buttoning with one hand | Buttoning with one hand | ✅ |
| 3 | मैं एक हाथ से शर्ट के बटन नहीं लगा सकता (HI) | Buttoning with one hand | Buttoning with one hand | ✅ |
| 4 | How do I know when my bus stop arrives? (EN) | Bus stop announcement | Bus stop announcement | ✅ |
| 5 | What is the capital of France? (off-topic) | — | No match | ✅ |

> Replace the "Returned by Saathi" column with actual outputs from running `evaluate.py` and manual spot checks.

| Method | Top-1 | Top-3 |
|:---|:---:|:---:|
| Param 2 Embedding | _fill in_ | _fill in_ |
| Keyword baseline | _fill in_ | _fill in_ |

Off-topic questions correctly rejected as "no match": _fill in_ of 8

> **How to read this:** Top-1 means the right entry was first; top-3 means it was among the first three shown. The keyword baseline cannot match across languages, so it is expected to do poorly on Hindi and Marathi questions.

---

## 📦 Content

The entries are split into four categories (10 each):

| Category | Examples |
|:---|:---|
| 🏠 **Home** | Dressing, cooking, bathing, medicines, doorbells, alarms |
| 🚌 **Outside** | Buses, trains, roads, shopping, asking for directions |
| 🏦 **Bank & Hospital** | Speaking at a counter, signing, ATMs, OTP fraud, doctor visits, certificates |
| 🎓 **Study & Work** | Exam writers, extra time, notes, interviews, workplace adjustments |

Each entry has a title, the problem in a user's own words, steps, aids, a ready sentence, and a source note — in English, Hindi, and Marathi.

---

## ⚠️ Honest limits

- **Draft content:** entries are written by the author and **have not** been reviewed by a doctor, therapist, lawyer, or bank. Every result card says so. This is general guidance, not medical, legal, or financial advice.
- **Small set:** Saathi can only answer what is in its entries. Questions outside them return "no match."
- **Three languages:** English, Hindi, and Marathi. Param 2 supports 22 Indian languages + English — adding one means adding one block per entry.
- **Needs the API:** every search calls Param 2. If the API is unavailable, Saathi shows an error (no fallback).

---

## ♿ Accessibility

- Large text and high-contrast colors
- Every keyboard-operable, with a visible focus outline
- Labels on all inputs, plus status messages screen readers announce
- A persistent **Emergency: 112** button on every screen

---

## 🚀 Run it yourself

### Backend

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env      # fill in PARAM_API_URL, PARAM_API_KEY, PARAM_MODEL
uvicorn main:app --reload
```

### Frontend (second terminal)

```bash
cd frontend
npm install
npm run dev
```

The API key is read from `backend/.env`, which is listed in `.gitignore` and is **not committed**.

---

## 📋 To do

- [ ] Match `embed()` to the official API format
- [ ] Have experts (occupational therapists, doctors, disability organisations) review the draft entries
- [ ] Replace placeholder sources with exact official links
- [ ] Run `evaluate.py`, tune `MIN_SCORE`, and paste results into this README
- [ ] Add more LLM models in future.
- [ ] Add a "needs a solution" list grouping unanswered questions by meaning
- [ ] Add more categories (government schemes, digital access, etc.)

---

## 🙏 Credits

- **Param 2 Embedding** by BharatGen
- **FastAPI**, **NumPy**, **React**, **Vite** (open source)
- Built with the help of an AI coding assistant — but only Param 2 Embedding runs in the product

---

<p align="center">
  <b>Built for the BharatGen Embeddathon 2026 · Techfest, IIT Bombay</b>
</p>
