import { Router } from "express";
import multer from "multer";
import { generateWithDocument } from "../services/gemini.js";
import { EXTRACTION_PROMPT } from "../config/prompts.js";

const router = Router();
const maxBytes = Number(process.env.MAX_UPLOAD_MB || 15) * 1024 * 1024;
const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
const MAX_ATTEMPTS = 3;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxBytes, files: 10 },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, JPG or PNG files are allowed."));
    }
  },
});

function parseModelJson(raw) {
  const cleaned = String(raw).replace(/```json|```/gi, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Model did not return a JSON object.");
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

function isBusyError(err) {
  return err?.status === 503 || /503|high demand/i.test(err?.message || "");
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

router.post("/analyze", upload.array("files", 10), async (req, res) => {
  if (!req.files?.length) {
    return res.status(400).json({ error: "Please upload at least one PDF or photo." });
  }

  let lastError;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const raw = await generateWithDocument({
        systemPrompt: EXTRACTION_PROMPT,
        files: req.files,
        userText: "Analyse the attached rental agreement pages and return the JSON.",
        expectJson: true,
      });

      return res.json(parseModelJson(raw));
    } catch (err) {
      lastError = err;
      console.error(`Analyze attempt ${attempt} failed:`, err.message);

      const shouldRetry = isBusyError(err) || err instanceof SyntaxError || /JSON/.test(err.message);
      if (!shouldRetry || attempt === MAX_ATTEMPTS) break;

      await sleep(2000 * attempt);
    }
  }

  console.error("Analyze gave up:", lastError);
  res.status(500).json({ error: "Could not analyse this document. Please try again." });
});

export default router;