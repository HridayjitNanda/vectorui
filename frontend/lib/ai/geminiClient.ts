import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

let client: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('GEMINI_API_KEY environment variable is not set.');
    client = new GoogleGenerativeAI(apiKey);
  }
  return client;
}

export function getGeminiModel(modelName: string = 'gemini-2.0-flash'): GenerativeModel {
  return getClient().getGenerativeModel({ model: modelName });
}

/**
 * Calls Gemini and parses the response as JSON.
 * Includes fallback model names if a specific version returns 404.
 */
export async function callGeminiJSON<T>(prompt: string): Promise<T> {
  const modelsToTry = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  let lastError: unknown = null;

  for (const mName of modelsToTry) {
    try {
      const gemini = getGeminiModel(mName);
      const result = await gemini.generateContent(prompt);
      const text = result.response.text().trim();
      const cleaned = text
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      return JSON.parse(cleaned) as T;
    } catch (err) {
      lastError = err;
      // try next model name
    }
  }

  throw lastError || new Error('Gemini API call failed');
}
