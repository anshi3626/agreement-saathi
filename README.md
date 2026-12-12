# Agreement Saathi

A plain-language reader for Indian rental and PG agreements. Upload a PDF or photos of the printed pages, and get a summary in English or Hindi, the key dates and amounts, the risky clauses, a checklist of next steps, and a chat where every answer quotes the line it comes from.

> Informational aid only. This is not legal, financial or medical advice. Before you sign, consult a local lawyer, especially for the deposit, lock-in and termination clauses.

**Built for:** students, migrants and parents who are signing a rental or PG agreement in a city they don't know, and who may read more comfortably in Hindi.

**Live app:** https://agreement-saathi.vercel.app

## What it does

1. **Upload:** a PDF with 2 or more pages, or several photos of printed pages (JPG or PNG). Two built-in sample agreements are included for a one-click test: a fair leave and license agreement, and a PG agreement with hidden traps. Click **Try this** on either sample card.
2. **Summary:** a plain-language summary in English or Hindi, with a Simple Mode for very short sentences. Read-aloud is supported in both languages through the browser's Web Speech API.
3. **Key facts:** dates and deadlines, amounts, tenant obligations, and consequences. Each item shows the exact quote from the document and its page number. Dates can be downloaded as a `.ics` calendar file.
4. **Risky clauses:** unusual or one-sided terms (for example, a lock-in with full deposit forfeiture, or entry without notice), each with a plain-language reason.
5. **Checklist:** next steps before signing, which you can tick off.
6. **Grounded Q&A:** ask follow-up questions. Answers come only from the uploaded document, with a verbatim quote. If the document does not say, the app replies: *"The document doesn't say."*
7. **Privacy:** documents are processed in memory for the request only and are not stored on the server. The **Delete Document & Clear Session** button clears everything in the browser.

## Scope

The app focuses on **rental and PG agreements** because they are a common, high-stakes document for the target readers. The same approach can later be extended to other official documents such as bank letters, insurance policies or government notices. Medical and hospital documents are out of scope.

## How AI is used

- **Primary model:** Google Gemini (`gemini-3.5-flash-lite` by default, set with `GEMINI_MODEL`). The model reads the PDF or photos directly, so no separate OCR step is needed.
- **Fallback models:** if the primary model is busy, the app retries with a second Gemini model (set with `GEMINI_FALLBACK_MODEL`). If both Gemini models are busy and the upload is only photos, the app tries NVIDIA's vision model (`NVIDIA_MODEL`, with `NVIDIA_API_KEY`). PDFs are not sent to NVIDIA.
- **Two prompts** in `backend/config/prompts.js`:
  - *Extraction prompt*: returns structured JSON (summary, key facts, checklist, risks), and requires a verbatim quote and page number for each fact.
  - *Q&A prompt*: answers only from the document, with a quote, and replies "The document doesn't say." when the answer is not in it.
- **Guardrails:** the model runs at low temperature (0.2), is asked for JSON output in extraction mode, and is told not to use general legal knowledge.

## When the AI gets it wrong

- **Quotes and page numbers:** every answer quotes the document with its page number, so users can check it against the original.
- **Not a professional:** the app is not a substitute for a lawyer or other expert. The disclaimer says so on every page.
- **Fallback:** if the primary model is busy, the app falls back to a second model, and then to a vision model for photos.
- **Known limitations:** quotes are not checked automatically against the document text, so users should verify the quoted line before relying on an answer. Very blurry photos may produce incomplete results. Output can vary slightly between runs.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS (deployed on Vercel)
- **Backend:** Node.js, Express, `@google/generative-ai`, `multer` (deployed on Render)
- **Browser APIs:** Web Speech API (read-aloud), Blob download (`.ics`)

## Project structure

```
rent-clarity/
├── backend/
│   ├── config/prompts.js        # Extraction and Q&A prompts
│   ├── routes/
│   │   ├── analyze.js           # POST /api/analyze
│   │   ├── chat.js              # POST /api/chat
│   │   └── samples.js           # GET /api/samples
│   ├── services/gemini.js       # Gemini and NVIDIA clients, fallback logic
│   ├── samples/                 # Two sample agreements (synthetic)
│   ├── server.js
│   └── render.yaml
└── frontend/
    ├── src/
    │   ├── components/          # Upload, summary, key facts, risks, checklist, chat
    │   ├── lib/api.js           # Backend calls
    │   └── App.jsx
    └── vercel.json
```

## Run locally

You need Node.js 18 or newer, and a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

**1. Backend**

```bash
cd backend
cp .env.example .env
# Put your key in .env: GEMINI_API_KEY=...
npm install
npm run dev
```

The API runs on `http://localhost:8080`. Check it with `http://localhost:8080/api/health`.

**2. Frontend** (in a second terminal)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite forwards `/api` requests to the backend, so no extra setup is needed locally.

## Deployment

- **Render (backend):** root directory `backend`, start command `node server.js`. Set `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL`, `NVIDIA_API_KEY`, `NVIDIA_MODEL` and `CORS_ORIGIN` (your Vercel URL) in the dashboard.
- **Vercel (frontend):** root directory `frontend`. Set `VITE_API_BASE_URL` to your Render URL.

## Privacy

- Uploaded documents are sent to the Google Gemini API to produce the answer, as with any cloud AI service. If Gemini is busy and the upload is a photo, the photo may be sent to NVIDIA's API as a backup. PDFs are only sent to Google Gemini. The app itself does not store them.
- Nothing is written to a database or to disk on the server. Uploads are held in memory for the request.
- The sample agreements are invented for testing. Do not upload real personal documents to a demo deployment.

## AI disclosure

This project was built with the help of **Claude** (Anthropic), used as an AI coding assistant for planning, writing and reviewing the code. The product's document analysis is powered by Google Gemini, with NVIDIA's vision model as a backup for photos, as described above.

## Next steps

- Compare two versions of an agreement and explain what changed.
- Support more document types, such as bank letters and insurance policies.
- Add automatic quote matching against the document text.
- Support PDF input for the NVIDIA backup, by converting pages to images.