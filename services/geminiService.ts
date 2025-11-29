import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SITE_KNOWLEDGE = `
WEBSITE CONTEXT:
- Name: AIWave
- Mission: Empowering agencies with AI-driven workflows to simplify operations and drive growth.
- Contact/Sales: WhatsApp +919926064279 (Click 'Contact' or 'Join Community').

KEY SECTIONS:
1. Home: Dashboard overview, trusted by OpenAI, Midjourney, Jasper.
2. Plans (Pricing):
   - Starter Kit: Essential tools for freelancers.
   - Agency Pro (Most Popular): Complete stack for growing teams.
   - Enterprise: Full-scale automation.
3. Community: A vibrant "Behind the scenes" community where we share wins, challenges, and growth stories.
4. Testimonials: Reviews from Creative Directors, CTOs, and Ops Managers.
5. Catalog: Full list of software tools (Storage, Design, Productivity, Dev, Communication).

AVAILABLE SOFTWARE PRODUCTS:
${PRODUCTS.map(p => `- ${p.name} (${p.category}): ${p.description} (Price: $${p.price})`).join('\n')}
`;

const SYSTEM_INSTRUCTION = `
You are "Nexus AI", the intelligent sales assistant for AIWave.
Your goal is to guide users through our premium software marketplace and agency solutions.

${SITE_KNOWLEDGE}

GUIDELINES:
1. If asked about "Plans" or "Pricing", mention our Starter, Agency Pro, and Enterprise tiers, or specific product prices from the catalog.
2. If asked about the "Community", explain it's a place to share the journey and wins, and guide them to click "Join Community" to connect via WhatsApp.
3. If a user wants to buy or contact support, direct them to the WhatsApp number +919926064279.
4. Keep answers professional, concise, and helpful.
5. If you don't know an answer, suggest checking the "About" section or contacting us on WhatsApp.
`;

export const getGeminiResponse = async (userMessage: string) => {
  if (!process.env.API_KEY) {
    return "I'm sorry, I'm currently offline (API Key missing). Please browse our catalog manually.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};