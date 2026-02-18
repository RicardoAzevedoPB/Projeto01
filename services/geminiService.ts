
import { GoogleGenAI } from "@google/genai";
import { SearchResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const searchBible = async (query: string): Promise<SearchResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for this bible query or topic and provide a concise summary with relevant verses: ${query}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const answer = response.text || "No results found.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || "Source",
        uri: chunk.web?.uri || "",
      }))
      .filter((s: any) => s.uri !== "") || [];

    return { answer, sources };
  } catch (error) {
    console.error("Search failed:", error);
    return { answer: "An error occurred during the search.", sources: [] };
  }
};

export const getDailyVerse = async (): Promise<{ reference: string; text: string }> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate an inspiring 'Verse of the Day' with its biblical reference and full text.",
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    return {
      reference: data.reference || "Matthew 7:7",
      text: data.text || "Seek and you shall find",
    };
  } catch (error) {
    return {
      reference: "Matthew 7:7",
      text: "Seek and you shall find",
    };
  }
};
