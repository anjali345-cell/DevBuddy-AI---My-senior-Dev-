
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is accessed from the environment
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Generates a response from the Gemini model based on user prompt.
 * Adapted specifically to match requested system instruction and config.
 */
export async function generateResponse(prompt: string, history: { role: string; content: string }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      // We pass the user prompt. For full history context in a real chat,
      // you could map the history to the Gemini format, but for now we follow the user's snippet.
      contents: prompt,
      config: {
        systemInstruction:
          "You are a helpful senior full stack developer who explains concepts simply. Use examples when needed. Assume the user is a junior developer working with you on a real-world company project.",
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    if (!response || !response.text) {
      throw new Error("No response from AI");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
