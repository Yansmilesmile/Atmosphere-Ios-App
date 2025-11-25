import { GoogleGenAI, Type } from "@google/genai";
import { MagicMoodResponse } from "../types";

export const generateMood = async (prompt: string): Promise<MagicMoodResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a single color and lighting mode for this mood/scene: "${prompt}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hex: { type: Type.STRING, description: "A valid 6-character hex color code (e.g. #FF0000)" },
            mode: { type: Type.STRING, description: "One of: SOLID, BREATHE, STROBE" },
            reasoning: { type: Type.STRING, description: "Short creative reason for the choice" }
          },
          required: ["hex", "mode", "reasoning"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as MagicMoodResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
