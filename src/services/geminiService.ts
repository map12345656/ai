/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { DesignEngine, GeneratedSite } from "../types";
import { ENGINES } from "../constants";

let genAI: GoogleGenAI | null = null;

function getAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please check your Secrets in AI Studio.");
    }
    genAI = new GoogleGenAI(apiKey);
  }
  return genAI;
}

const SYSTEM_PROMPT = `You are a world-class frontend designer and developer. 
Your goal is to generate a professional, "beautiful" website component (HTML + Tailwind CSS) based on a user's description and a specific Design Engine.

CRITICAL RULES:
1. Use ONLY Tailwind CSS v4 classes for styling.
2. The site must be responsive and visually stunning.
3. Use Lucide icons structure.
4. Provide the output in clean JSON format.`;

export async function generateWebsite(prompt: string, engineId: DesignEngine): Promise<GeneratedSite> {
  const engine = ENGINES.find(e => e.id === engineId);
  const engineContext = engine ? `Using the ${engine.name} aesthetic: ${engine.recipe}` : "";

  try {
    const ai = getAI();
    const model = ai.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
      systemInstruction: SYSTEM_PROMPT,
    });

    const result = await model.generateContent(`User Request: ${prompt}\n\nDesign Context: ${engineContext}\n\nReturn JSON with "html", "css" (optional extras), and "explanation".`);
    const response = await result.response;
    const text = response.text();
    
    const data = JSON.parse(text);
    return {
      html: data.html || "<div>Error generating site structure</div>",
      css: data.css || "",
      explanation: data.explanation || "Генерирано от Aether AI."
    };
  } catch (e) {
    console.error("Gemini Generation Error:", e);
    throw e;
  }
}
