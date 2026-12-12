import { Router } from "express";
import multer from "multer";
import { generateWithDocument } from "../services/gemini.js";
import { EXTRACTION_PROMPT } from "../config/prompts.js";

const router = Router();
const maxBytes = Number(process.env.MAX_UPLOAD_MB || 15) * 1024 * 1024;
const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];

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

router.post("/analyze", upload.array("files", 10), async (req, res) => {
  if (!req.files?.length) {
    return res.status(400).json({ error: "Please upload at least one PDF or photo." });
  }

  try {
    const raw = await generateWithDocument({
      systemPrompt: EXTRACTION_PROMPT,
      files: req.files,
      userText: "Analyse the attached rental agreement pages and return the JSON.",
      expectJson: true,
    });

    res.json(JSON.parse(raw));
  } catch (err) {
    console.error("Analyze failed:", err);
    res.status(500).json({ error: "Could not analyse this document. Please try again." });
  }
});

export default router;