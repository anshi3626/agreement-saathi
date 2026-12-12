import { Router } from "express";
import multer from "multer";
import { generateWithDocument } from "../services/gemini.js";
import { QA_PROMPT } from "../config/prompts.js";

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

router.post("/chat", upload.array("files", 10), async (req, res) => {
  const question = req.body.question?.trim();

  if (!question) {
    return res.status(400).json({ error: "Please ask a question." });
  }
  if (question.length > 500) {
    return res.status(400).json({ error: "Question is too long. Keep it under 500 characters." });
  }
  if (!req.files?.length) {
    return res.status(400).json({ error: "Upload the agreement along with your question." });
  }

  try {
    const answer = await generateWithDocument({
      systemPrompt: QA_PROMPT,
      files: req.files,
      userText: question,
    });

    res.json({ answer: answer.trim() });
  } catch (err) {
    console.error("Chat failed:", err);
    res.status(500).json({ error: "Could not answer this question. Please try again." });
  }
});

export default router;