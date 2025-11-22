import express from "express";
import { callAI } from "../services/aiService.js";

const router = express.Router();

router.post("/assist", async (req, res) => {
  const { type, prompt } = req.body;

  const systemPrompt =
    type === "pitch"
      ? "You are an expert startup pitch analyzer. Improve the user's idea."
      : "Respond helpfully.";

  const answer = await callAI({
    system: systemPrompt,
    prompt: prompt,
  });

  res.json({ success: true, answer });
});

export default router;
