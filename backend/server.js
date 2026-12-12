import "dotenv/config";
import express from "express";
import cors from "cors";
import analyzeRoute from "./routes/analyze.js";
import chatRoute from "./routes/chat.js";
import samplesRoute from "./routes/samples.js";

const app = express();
const port = process.env.PORT || 8080;

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  });
});

app.use("/api", samplesRoute);
app.use("/api", analyzeRoute);
app.use("/api", chatRoute);

app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

app.listen(port, () => {
  console.log(`Agreement Saathi API running on http://localhost:${port}`);
});
