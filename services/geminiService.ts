
import { GoogleGenAI } from "@google/genai";

export const transformToProfessional = async (
  base64Image: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const mimeType = base64Image.split(';')[0].split(':')[1];
  const data = base64Image.split(',')[1];

  // Specific prompt requested by the user: 
  // Background: Sophisticated IT startup office
  // Clothing: Clean business casual
  const prompt = `
    Edit this photo to transform the person into a professional profile picture.
    CRITICAL: Keep the person's face and identity exactly as they are.
    BACKGROUND: Change the background to a sophisticated, modern, and slightly blurred IT startup office with natural light and tech-centric aesthetics.
    CLOTHING: Change the person's outfit to high-quality, clean business casual attire (e.g., a crisp button-down shirt, a smart sweater, or a stylish blazer over a plain tee).
    STYLE: The final image should look like a high-end commercial portrait with professional lighting and sharp focus on the subject.
    Return only the edited image.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt
          },
        ],
      },
    });

    let imageUrl = '';
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageUrl) {
      throw new Error("No image was generated.");
    }

    return imageUrl;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to transform image. Please try again.");
  }
};
