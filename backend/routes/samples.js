import { Router } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router = Router();
const samplesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "samples");

const samples = [
  {
    id: "fair-rental",
    title: "Fair Leave & License Agreement",
    description: "11-month rental with clear terms and no hidden traps.",
    file: "sample_fair_rental_agreement.pdf",
  },
  {
    id: "trap-pg",
    title: "PG Agreement with Hidden Traps",
    description: "Lock-in, deposit forfeiture, room entry without notice and short-notice termination.",
    file: "sample_trap_pg_agreement.pdf",
  },
];

router.get("/samples", (req, res) => {
  res.json(samples.map(({ file, ...details }) => details));
});

router.get("/samples/:id/file", (req, res) => {
  const sample = samples.find((item) => item.id === req.params.id);
  if (!sample) {
    return res.status(404).json({ error: "Sample not found." });
  }

  res.sendFile(path.join(samplesDir, sample.file), (err) => {
    if (err && !res.headersSent) {
      res.status(500).json({ error: "Could not load this sample." });
    }
  });
});

export default router;