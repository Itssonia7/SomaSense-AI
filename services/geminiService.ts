
import { GoogleGenAI, Type } from "@google/genai";
import { SOMATIC_STATES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function mapSensationToState(query: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a Somatic Psychiatrist. Map the user's emotion or sensation to one of the Physical Zones or Positive Radiance states.
      
      RADIANCE ENGINE ZONES (Prioritize these for positive vibes):
      - chest_radiance (CONFIDENT, BOLD, PROUD, STRONG, CAPABLE, BRAVE, RADIANT)
      - stomach_peace (JOYFUL, PEACEFUL, SAFE, CALM, CONTENT, RELAXED, PLAYFUL)
      - vocal_radiance (UNDERSTOOD, HEARD, AUTHENTIC, HONEST, EXPRESSIVE)
      - cranial_clarity (INSPIRED, CREATIVE, CLEAR, FOCUSED, VISIONARY)
      
      TENSION / ARMOR ZONES:
      1. Expression (throat_tension) -> [Misunderstood, silenced, judged, ignored]
      2. Security (upper_thighs_armor) -> [Insecure, worthless, unstable, unsupported]
      3. Protection (heart_armor) -> [Unloved, lonely, heartbroken, guarded, cold, melancholy]
      4. Survival (belly_armor) -> [Scared, anxious, panicked, future-dread, famine]
      5. Power (solar_plexus_tension) -> [Anger, shame, guilt, controlled, powerless]
      6. Responsibility (shoulders_tension) -> [Overwhelmed, burdened, heavy, tired]
      7. Detail-Worry (thumb_nail_tension) -> [Perfectionism, micro-management, doubt, restlessness]
      
      Available State IDs: ${Object.keys(SOMATIC_STATES).join(", ")}
      
      REASONING RULE: If an emotion is abstract (e.g., 'melancholy' or 'exuberant'), find its 'Closest Physical Relative'. 
      Example: 'Melancholy' is low energy, heavy, and sad -> Map to heart_armor (Protection).
      Example: 'Exuberant' is high energy, expansive and powerful -> Map to chest_radiance.
      
      If the input is gibberish or non-emotional, return an empty stateId.
      
      Query: "${query}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            stateId: {
              type: Type.STRING,
              description: "The ID of the somatic state. Must be one of the available IDs or null.",
            },
            reasoning: {
              type: Type.STRING,
              description: "Brief 'Psychiatrist' reasoning for this mapping.",
            }
          },
          required: ["stateId"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data.stateId || null;
  } catch (error) {
    console.error("Gemini Error Mapping Sensation:", error);
    return null;
  }
}
