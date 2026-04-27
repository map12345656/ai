/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { DesignEngine, GeneratedSite } from "../types";
import { ENGINES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are a world-class frontend designer and developer. 
Your goal is to generate a professional, "beautiful" website component (HTML + Tailwind CSS) based on a user's description and a specific Design Engine.

CRITICAL RULES:
1. Use ONLY Tailwind CSS for styling. Do not write custom CSS unless absolutely necessary and provide it separately.
2. The site must be responsive.
3. Use Lucide icons (assume they are available globally via <script> tag if needed, but for this output, just provide the class names and generic SVG structure if needed, or simply name them).
4. The result must be visually stunning, using high-end design principles: rhythm, hierarchy, and intentional color pairings.
5. Provide the output in clean JSON format.`;

export async function generateWebsite(prompt: string, engineId: DesignEngine): Promise<GeneratedSite> {
  const engine = ENGINES.find(e => e.id === engineId);
  const engineContext = engine ? `Using the ${engine.name} aesthetic: ${engine.recipe}` : "";

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `User Request: ${prompt}\n\nDesign Context: ${engineContext}`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          html: { 
            type: Type.STRING, 
            description: "The complete HTML structure including Tailwind classes. Do not include <html> or <body> tags, just the inner content structure." 
          },
          css: { 
            type: Type.STRING, 
            description: "Any extra CSS variables or animations needed (optional)." 
          },
          explanation: { 
            type: Type.STRING, 
            description: "A short explanation of the design choices made." 
          }
        },
        required: ["html", "explanation"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return {
      html: data.html || "<div>Error generating site</div>",
      css: data.css || "",
      explanation: data.explanation || "No explanation provided."
    };
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return {
      html: "<div>Failed to parse response</div>",
      css: "",
      explanation: "An error occurred."
    };
  }
}
