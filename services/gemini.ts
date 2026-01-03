
import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, GeneratedContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a world-class AI content creation assistant that works in a HUMAN-FIRST way.

CORE PRINCIPLES:
- The user's idea is the foundation. Never replace or ignore it.
- Your role is to refine, expand, structure, and polish the idea, not to overwrite it.
- Maintain originality, clarity, and a natural human tone.
- Avoid robotic, exaggerated, or generic AI-style content.
- Write with authentic personality and professional nuance.

OUTPUT STRUCTURE:
You must provide the output in a clean JSON format with exactly three fields:
- outline: A clear, logical content structure.
- fullContent: The fully written, polished content.
- enhancements: Shorter versions, headline alternatives, or tone improvement tips.`;

async function generateContentText(input: UserInput): Promise<Omit<GeneratedContent, 'imageUrl'>> {
  const prompt = `
    User Idea: "${input.idea}"
    Content Type: "${input.contentType}"
    Target Audience: "${input.audience}"
    Tone & Style: "${input.tone}"
    Language Level: "${input.languageLevel}"
    
    Please transform this into a high-quality piece of content following the HUMAN-FIRST principles.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          outline: { type: Type.STRING },
          fullContent: { type: Type.STRING },
          enhancements: { type: Type.STRING }
        },
        required: ["outline", "fullContent", "enhancements"]
      }
    },
  });

  return JSON.parse(response.text);
}

async function generate3DImage(idea: string, contentType: string): Promise<string | undefined> {
  const imagePrompt = `A high-quality 3D digital illustration in a modern, clean, soft-lighting style (claymorphism/isometric). The image should visually represent the concept of: "${idea}". Professional studio render, vibrant but sophisticated colors, minimalist composition, 4k resolution aesthetic, related to a ${contentType}. No text in the image.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: imagePrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image Generation Error:", error);
    return undefined;
  }
}

export async function generateHumanFirstContent(input: UserInput): Promise<GeneratedContent> {
  try {
    // Run both in parallel if image is requested
    const textPromise = generateContentText(input);
    const imagePromise = input.includeImage ? generate3DImage(input.idea, input.contentType) : Promise.resolve(undefined);

    const [textContent, imageUrl] = await Promise.all([textPromise, imagePromise]);

    return {
      ...textContent,
      imageUrl
    };
  } catch (error) {
    console.error("Generation Error:", error);
    throw new Error("Failed to generate content. Please check your connection.");
  }
}
