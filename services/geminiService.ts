
import { GoogleGenAI, Type } from "@google/genai";
import { DayEvent, DailyInsight } from "../types";

export const analyzeDay = async (events: DayEvent[]): Promise<DailyInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const eventSummary = events.map(e => `- ${e.title} (${e.category}): ${e.startTime} to ${e.startTime + e.duration}`).join('\n');

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following daily schedule and provide deep psychological and productivity insights. 
    Focus on energy management, balance between deep work and rest, and identifying potential time leaks.
    
    Schedule:
    ${eventSummary}
    
    Current timestamp: ${new Date().toISOString()}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A high-level empathetic summary of the day's flow." },
          topEnergyGiver: { type: Type.STRING, description: "The most positive/energizing activity found." },
          topEnergyDrainer: { type: Type.STRING, description: "The most draining or inefficient part of the day." },
          suggestion: { type: Type.STRING, description: "One specific, actionable change for tomorrow." },
        },
        required: ["summary", "topEnergyGiver", "topEnergyDrainer", "suggestion"],
      },
    },
  });

  try {
    return JSON.parse(response.text.trim()) as DailyInsight;
  } catch (err) {
    return {
      summary: "I couldn't analyze the day right now, but looking at your blocks, you have a unique rhythm going.",
      topEnergyGiver: "Keep focusing on what feels meaningful.",
      topEnergyDrainer: "Watch out for fragmented blocks of time.",
      suggestion: "Try to cluster your focus activities together."
    };
  }
};
