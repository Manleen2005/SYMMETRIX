import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT, GEMINI_MODEL } from "../constants";

// Securely fetch the API key from Vite's environment configuration
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function askGemini(metrics: any): Promise<string> {
  if (!apiKey) {
    console.warn("AI Orchestrator Warning: VITE_GEMINI_API_KEY is not set.");
    return "AI Engine Standby: Key missing.";
  }

  try {
    const modelName = GEMINI_MODEL || "gemini-2.5-flash";
    const model = genAI.getGenerativeModel({ model: modelName });
    
    const prompt = `${SYSTEM_PROMPT}\n\n[LIVE TELEMETRY FRAME]:\n${JSON.stringify(metrics, null, 2)}`;
    
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error: any) {
    console.error("Gemini SRE Inference Failure:", error);
    return `Orchestrator Latency Exception: ${error.message}`;
  }
}