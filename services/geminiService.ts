
import { GoogleGenAI, Type } from "@google/genai";
import { Tone, GeneratedContent, SocialPost, AspectRatio, PlatformKey } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const textResponseSchema = {
    type: Type.OBJECT,
    properties: {
        linkedin: { type: Type.STRING, description: 'Professional, in-depth, long-form post for LinkedIn.' },
        twitter: { type: Type.STRING, description: 'Short, punchy, engaging post for Twitter/X (max 280 characters).' },
        instagram: { type: Type.STRING, description: 'Visually focused caption with 5-7 relevant hashtags for Instagram.' },
        imagePrompt: { type: Type.STRING, description: 'A visually descriptive prompt for an AI image generator based on the core idea. The prompt should be creative and detailed.' }
    },
    required: ['linkedin', 'twitter', 'instagram', 'imagePrompt']
};


// FIX: Refactor to use systemInstruction for the persona and simplify the user prompt.
const generateTextContent = async (idea: string, tone: Tone) => {
    const prompt = `Based on the following idea and tone, generate content for LinkedIn, Twitter/X, and Instagram.

Idea: "${idea}"
Tone: "${tone}"`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            systemInstruction: "You are an expert social media manager.",
            responseMimeType: "application/json",
            responseSchema: textResponseSchema,
        }
    });
    
    const text = response.text;
    try {
        return JSON.parse(text);
    } catch (e) {
        console.error("Failed to parse JSON response:", text);
        throw new Error("Received an invalid format from the text generation API.");
    }
};

const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string> => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("Image generation failed to return an image.");
};

export const generateSocialMediaContent = async (idea: string, tone: Tone): Promise<GeneratedContent> => {
    const textData = await generateTextContent(idea, tone);
    const imagePrompt = textData.imagePrompt;

    if (!imagePrompt) {
        throw new Error("Could not generate an image prompt.");
    }

    const [linkedinImage, twitterImage, instagramImage] = await Promise.all([
        generateImage(imagePrompt, '4:3'),
        generateImage(imagePrompt, '16:9'),
        generateImage(imagePrompt, '1:1'),
    ]);

    return {
        [PlatformKey.LinkedIn]: { text: textData.linkedin, imageUrl: linkedinImage },
        [PlatformKey.Twitter]: { text: textData.twitter, imageUrl: twitterImage },
        [PlatformKey.Instagram]: { text: textData.instagram, imageUrl: instagramImage },
    };
};