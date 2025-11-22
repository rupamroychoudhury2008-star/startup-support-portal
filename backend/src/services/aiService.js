import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";

const genAI = new GoogleGenerativeAI(GEMINI_KEY);

export async function callAI({ system = "", prompt = "" }) {
  if (!GEMINI_KEY) {
    return "❌ GEMINI_API_KEY not configured in backend/.env";
  }

  try {
    // Build combined prompt
    const fullPrompt = system ? `${system}\n\n${prompt}` : prompt;

    const model = genAI.getGenerativeModel({ model: MODEL });

    const result = await model.generateContent(fullPrompt);

    return result.response.text();
  } catch (err) {
    console.error("Gemini AI Error:", err);
    return "AI error: " + err.message;
  }
}
