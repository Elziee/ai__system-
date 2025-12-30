import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("The API_KEY environment variable is not set.");
}

/**
 * In a production environment, this client would be initialized on a secure backend server.
 * Here, we centralize its creation to improve code structure and simulate that separation.
 */
export const ai = new GoogleGenAI({ apiKey: API_KEY });
