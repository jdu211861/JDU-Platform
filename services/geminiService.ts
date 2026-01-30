import { GoogleGenAI } from "@google/genai";
import { Project } from '../types';

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API_KEY is missing");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export const analyzeProject = async (project: Project, language: string): Promise<string> => {
  const client = getClient();
  if (!client) return "API Key configuration error.";

  try {
    const prompt = `
      Analyze the following student project for the JDU Digital Projects Platform.
      Project Title: ${project.title}
      Category: ${project.category}
      Tech Stack: ${project.techStack.join(', ')}
      Description: ${project.description}

      Please provide a concise (max 100 words) professional analysis in ${language} language. 
      Focus on its potential real-world impact and technical merit.
      Format as plain text.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Analysis unavailable.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Could not generate analysis at this time.";
  }
};