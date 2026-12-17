# Saathi
Everyday help for people with disabilities: describe a problem in your own words and find checked steps, aids and a ready sentence to show others. Built on Param 2 Embedding, the only AI model.

## Run
Backend: `cd backend && pip install -r requirements.txt && cp .env.example .env`, fill `.env`, then `uvicorn main:app --reload`
Frontend: `cd frontend && npm install && npm run dev`

## Model calls (Param 2 Embedding only, in `embed()` in backend/main.py)
1. Once per server start: embed all entry titles and problems (English, Hindi, Marathi).
2. Once per search: embed the user's query.
No other model runs in the product. Answers are pre-written and shown as stored.

## Evaluation
Run `cd backend && python evaluate.py`. It reads `test_questions.json` (49 questions with a known answer in English, Hindi and Marathi, plus 8 off-topic ones) and prints top-1 and top-3 accuracy for embedding search against a keyword baseline, and how many off-topic questions correctly return no match. Paste the results here:

- Embedding top-1: _fill in_   top-3: _fill in_
- Keyword top-1: _fill in_   top-3: _fill in_
- Off-topic correctly rejected: _fill in_

## To do
- Match `embed()` to the official API format.
- Have an expert check the 40 draft entries (checked=false) and replace sources with exact official links.
- Run evaluate.py, tune MIN_SCORE and paste the results above.

## Credits
FastAPI, NumPy, React, Vite. Code written with an AI coding tool (Claude).
