import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side if API key exists
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    appName: "AI Product Documentary Director",
    engine: "Gen-Lock Continuity Engine V1.0",
  });
});

// AI Generate Project / Storyboard Route
app.post("/api/ai/generate-project", async (req, res) => {
  try {
    const { productName, productCategory, documentaryAngle, coreEmotion, targetAudience } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        success: false,
        fallback: true,
        message: "GEMINI_API_KEY not found. Using built-in high-fidelity production templates.",
      });
    }

    const prompt = `You are a master commercial documentary film director for high-end product films (like Apple, Nike, Dyson).
Create a complete 4-Beat, 16-Scene commercial documentary script and Gen-Lock continuity blueprint for the product: "${productName || 'Adidas Ultraboost Light'}".
Category: ${productCategory || 'Footwear / Running'}
Documentary Angle: ${documentaryAngle || 'Behind the Tech'}
Core Story/Emotion: ${coreEmotion || 'Uncompromising lightness and energy return'}
Target Audience: ${targetAudience || 'Modern urban athletes and tech enthusiasts'}

Output a structured JSON with:
1. "productName": string
2. "tagline": string in Thai & English
3. "coreStory": string (in Thai)
4. "docAngle": string
5. "overallConfidence": number (between 92 and 98)
6. "scenes": array of exactly 16 scene objects.
Each scene must have:
- "id": number (1 to 16)
- "clipId": number (1 for scenes 1-4: Hook, 2 for scenes 5-8: Discovery, 3 for scenes 9-12: Emotional Proof, 4 for scenes 13-16: Resolution)
- "clipName": string ("CLIP 01: HOOK", "CLIP 02: DISCOVERY", "CLIP 03: EMOTIONAL PROOF", "CLIP 04: RESOLUTION")
- "timeRange": string (e.g. "0:00 - 0:02", "0:02 - 0:04", etc.)
- "duration": 2
- "title": string (engaging title)
- "visualPrompt": string (detailed cinematic prompt with lighting, macro texture, 8K hyper-detailed, Gen-Lock anchor details)
- "cameraShot": string (e.g. "Macro Probe 24mm", "Low-Angle Tracking Dolly", "Orbit 360", "Overhead Top-Down", "Medium Close-up 50mm")
- "cameraMovement": string (e.g. "Slow Push-In 1.2x", "Dynamic Pan Right", "Speed Ramp 60fps", "Smooth Crane Up")
- "keepFaceAndProduct": true
- "thaiScript": string (natural, punchy Thai voiceover narration, under 80 characters per scene)
- "thaiScriptPhonetic": string (pronunciation transliteration helper for English/brand names, e.g. "BOOST (บูสท์)")
- "subtitleText": string (clean on-screen Thai caption, under 35 characters)
- "subtitleStyle": "kinetic-bold" | "cinematic-glow" | "minimal-bottom" | "karaoke-highlight"
- "visualAnchorType": "product_hero" | "character_action" | "material_macro" | "lifestyle_context"
- "continuityStatus": object { "face": "pass" | "locked", "product": "pass" | "locked", "environment": "pass" | "locked", "state": "pass" | "locked" }
- "continuityConfidence": number (e.g. 94 to 99)
- "locked": true`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      data: parsed,
    });
  } catch (error: any) {
    console.error("Gemini Storyboard Generation Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate AI storyboard",
    });
  }
});

// AI Script Rewrite / Polish Endpoint
app.post("/api/ai/polish-script", async (req, res) => {
  try {
    const { script, tone, product } = req.body;
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        success: true,
        polishedScript: script,
        phonetic: "Generated offline mode",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Polish this Thai voiceover line for a documentary on "${product}":
Line: "${script}"
Tone: ${tone || 'Commercial Tech Documentary (Sophisticated & Emotional)'}
Rules:
1. Keep it under 60 Thai characters.
2. Ensure impactful, natural spoken cadence.
3. Provide phonetic guide for English loanwords.
Return JSON: { "polishedScript": string, "phonetic": string, "subtitle": string }`,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      ...parsed,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// AI Continuity Repair Endpoint
app.post("/api/ai/repair-continuity", async (req, res) => {
  try {
    const { scene, referenceSeed } = req.body;
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        success: true,
        repairedPrompt: `${scene.visualPrompt}, [GEN-LOCK: Fixed Seed #${referenceSeed || 42891}, Strict Lighting 5600K Key + Rim, Zero Geometry Drift]`,
        continuityConfidence: 98,
        status: "locked",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `You are the Gen-Lock Continuity Engine optimizer.
A video generation scene drifted from the reference anchor.
Scene Prompt: "${scene.visualPrompt}"
Camera: "${scene.cameraShot}"
Repair this prompt to lock character face ID, product material CAD geometry, and lighting color temperature to seed #${referenceSeed || 88124}.
Return JSON: { "repairedPrompt": string, "continuityConfidence": number, "explanation": string }`,
      config: { responseMimeType: "application/json" },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({ success: true, ...parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Setup Vite middleware
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Product Documentary Director Server running at http://localhost:${PORT}`);
  });
}

start();
