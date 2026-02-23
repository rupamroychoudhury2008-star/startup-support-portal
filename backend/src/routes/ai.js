import express from "express";
import { callAI } from "../services/aiService.js";

const router = express.Router();

// Extracting prompts into a dictionary makes it much easier to add new types later
const SYSTEM_PROMPTS = {
  pitch: "You are an expert startup pitch analyzer. Improve the user's idea.",
  default: "Respond helpfully.",
};

router.post("/assist", async (req, res) => {
  try {
    const { type, prompt } = req.body;

    // Basic validation to ensure the AI actually gets a prompt
    if (!prompt) {
      return res.status(400).json({ success: false, error: "Prompt is required." });
    }

    // Fallback to default if the type isn't found
    const systemPrompt = SYSTEM_PROMPTS[type] || SYSTEM_PROMPTS.default;

    const answer = await callAI({
      system: systemPrompt,
      prompt, // Used object property shorthand here
    });

    res.json({ success: true, answer });
    
  } catch (error) {
    // Catching errors prevents the server from crashing or the request hanging
    console.error("AI Assistance Error:", error);
    res.status(500).json({ success: false, error: "Failed to process AI request." });
  }
});

export default router;
