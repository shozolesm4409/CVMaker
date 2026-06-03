import { GoogleGenAI } from "@google/genai";

// Always use process.env.API_KEY directly when initializing the GoogleGenAI client instance
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeCVContent = async (section: string, text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional resume writer. Optimize the following ${section} section of a CV to be more impactful and professional. Use action verbs and quantifiable achievements where possible. Output ONLY the optimized text.
      
      Original text: ${text}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || text;
  } catch (error) {
    console.error("Gemini optimization error:", error);
    return text;
  }
};

export const generateSummary = async (experience: string, skills: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on the following experience and skills, write a professional 3-sentence professional summary for a CV.
      Experience: ${experience}
      Skills: ${skills}`,
    });
    return response.text;
  } catch (error) {
    return "";
  }
};