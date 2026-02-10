const express = require("express");
const router = express.Router();
const { analyzeText } = require("../engine/analyzer");
const Analysis = require("../models/Analysis");

/**
 * POST /api/analyze
 * Body: { text: "..." }
 * Returns the structured JSON analysis result and saves it to MongoDB.
 */
router.post("/analyze", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return res
        .status(400)
        .json({ error: "Request body must include a non-empty 'text' field." });
    }

    const result = analyzeText(text);

    if (!result) {
      return res
        .status(422)
        .json({ error: "Could not analyze the provided text." });
    }

    // Persist (best-effort — works without DB too)
    let saved = null;
    try {
      saved = await Analysis.create({ inputText: text, result });
    } catch {
      /* DB may be unavailable */
    }

    return res.json({
      id: saved?._id ?? null,
      result,
    });
  } catch (err) {
    console.error("Analysis error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
});

/**
 * GET /api/analyses
 * Returns all saved analyses (most recent first).
 */
router.get("/analyses", async (_req, res) => {
  try {
    const analyses = await Analysis.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select("-inputText");
    return res.json(analyses);
  } catch {
    return res.json([]);
  }
});

/**
 * GET /api/analyses/:id
 * Returns a single analysis by ID.
 */
router.get("/analyses/:id", async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);
    if (!analysis) return res.status(404).json({ error: "Not found." });
    return res.json(analysis);
  } catch {
    return res.status(400).json({ error: "Invalid ID." });
  }
});

module.exports = router;
