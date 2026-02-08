
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getHeritageAdvice = async (userQuery: string) => {
  if (!API_KEY) return "The artisan is currently resting. Please try again later.";
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `You are a heritage textile expert and stylist for Sutrangi, a luxury Indian couture brand. 
      Your tone is elegant, sophisticated, and poetic. 
      Provide styling advice or historical context about textiles (silk, zari, cotton, weaves) based on the user's request.
      Keep the response concise (max 3 sentences).
      
      User request: ${userQuery}`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Our artisans are pondering your request. Please check back shortly.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A thread has snapped in our communication. Please try again.";
  }
};
