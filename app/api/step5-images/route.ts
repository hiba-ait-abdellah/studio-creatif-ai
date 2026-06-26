import { NextRequest, NextResponse } from "next/server";
import { replicate } from "@/lib/replicate";
import Groq from "groq-sdk";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const cacheDir = path.join(process.cwd(), "app", "api", "step5-images");
const cachePath = path.join(cacheDir, "cache.json");

// Helper to load/initialize the cache safely
async function getCache(): Promise<Record<string, string>> {
  try {
    if (!fs.existsSync(cacheDir)) {
      await fs.promises.mkdir(cacheDir, { recursive: true });
    }
    if (!fs.existsSync(cachePath)) {
      await fs.promises.writeFile(cachePath, JSON.stringify({}), "utf-8");
      return {};
    }
    const data = await fs.promises.readFile(cachePath, "utf-8");
    return JSON.parse(data);
  } catch (e) {
    console.error("Cache read error:", e);
    return {};
  }
}

// Helper to write to the cache file
async function saveCache(cache: Record<string, string>) {
  try {
    if (!fs.existsSync(cacheDir)) {
      await fs.promises.mkdir(cacheDir, { recursive: true });
    }
    await fs.promises.writeFile(cachePath, JSON.stringify(cache, null, 2), "utf-8");
  } catch (e) {
    console.error("Cache write error:", e);
  }
}

// Generate a deterministic cache key for the scene and brand combination
function getCacheKey(scene: any, brand: any) {
  const content = JSON.stringify({
    brandName: brand.brandName,
    positioning: brand.positioning,
    tone: brand.brandTone,
    audienceEmotion: brand.audienceEmotion,
    colorPalette: brand.colorPalette,
    label: scene.label,
    gesture: scene.gesture,
    voiceover: scene.voiceover
  });
  return crypto.createHash("sha256").update(content).digest("hex");
}

// Replicate rate-limit-safe run wrapper
async function runWithRetry(
  model: string,
  input: Record<string, unknown>,
  retries = 5
): Promise<string[]> {
  if (!replicate) throw new Error("Replicate not configured");
  
  for (let i = 0; i < retries; i++) {
    try {
      const output = await replicate.run(model as `${string}/${string}`, { input });
      return output as string[];
    } catch (err: any) {
      const status = err.status || err.response?.status || err.statusCode;
      
      let retryAfterSeconds = 10; // Default fallback if headers are missing
      const headers = err.headers || err.response?.headers;
      if (headers) {
        const retryAfterVal = typeof headers.get === "function" 
          ? headers.get("retry-after") 
          : headers["retry-after"];
        if (retryAfterVal) {
          const parsed = parseInt(retryAfterVal, 10);
          if (!isNaN(parsed) && parsed > 0) {
            retryAfterSeconds = parsed;
          }
        }
      }

      if (status === 429 && i < retries - 1) {
        console.log(`⏳ Replicate Rate limited (429) - waiting exactly ${retryAfterSeconds}s before retry ${i + 1}/${retries}...`);
        await new Promise((r) => setTimeout(r, retryAfterSeconds * 1000));
      } else {
        throw err;
      }
    }
  }
  throw new Error("Max retries reached");
}

// Translate scene voiceover/gesture into descriptive visual English prompts using Groq
async function translateSceneDescription(scene: any, brand: any): Promise<string> {
  const { gesture, voiceover, label } = scene;
  const { brandName, brandTone, positioning } = brand;

  try {
    const prompt = `
Generate a purely visual description in English for a cinematic scene based on the following context.
Context:
- Brand Name: ${brandName}
- Brand Tone/Style: ${brandTone}
- Brand Positioning: ${positioning}
- Scene Type: ${label}
- Physical Action/Gesture: ${gesture}
- Voiceover Narrative: ${voiceover}

Instructions:
1. Translate any French/Darija elements into clear visual English.
2. Focus entirely on visual description: describe the subject, their visual action, and the specific environment/setting.
3. NEVER include any dialogue, spoken words, or text.
4. Keep the sentence concise, direct, and concrete.
5. Max 35 words.

Example Output: "A close-up shot of a hand gently pouring golden argan oil from a sleek black glass dropper onto dark slate stones, soft steam rising in a luxury spa environment."
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You translate and embellish cinematic brand scene descriptions from French/Darija into single-sentence visual instructions in English for image generation. Return only the English description sentence, no other text."
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 60
    });

    return (completion.choices[0].message.content || "").replace(/"/g, "").trim();
  } catch (error) {
    console.error("Groq translation error:", error);
    return `${gesture || voiceover || "A cinematic scene"}`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { brand, scene, sceneIndex } = body;

    if (!brand || !scene) {
      return NextResponse.json({ error: "Brand and scene are required" }, { status: 400 });
    }

    const cache = await getCache();
    const key = getCacheKey(scene, brand);

    if (cache[key]) {
      console.log(`🎯 Cache hit for Scene ${sceneIndex}:`, cache[key]);
      return NextResponse.json({ url: cache[key] });
    }

    if (!replicate) {
      console.log("Replicate client not initialized (missing token)");
      return NextResponse.json({ error: "Replicate client not configured" }, { status: 500 });
    }

    console.log(`🎨 Translating and generating image for Scene ${sceneIndex} (${scene.label})...`);
    const visualDesc = await translateSceneDescription(scene, brand);
    
    const brandColors = brand.colorPalette && brand.colorPalette.length
      ? `brand color palette matching ${brand.colorPalette.join(", ")}`
      : "premium luxury brand color palette";

    // Compose the visually descriptive prompt (Requirements: subject, action, environment, mood, cinematic lighting, premium commercial photography, brand color palette, realistic, vertical 9:16)
    const prompt = [
      visualDesc,
      brand.audienceEmotion ? `mood: ${brand.audienceEmotion}` : "",
      "cinematic lighting",
      "premium commercial photography",
      brandColors,
      "realistic",
      "vertical 9:16 aspect ratio"
    ].filter(Boolean).join(", ");

    console.log(`🚀 Triggering Replicate for Scene ${sceneIndex} prompt: "${prompt}"`);
    
    const output = await runWithRetry(
      "black-forest-labs/flux-schnell",
      {
        prompt,
        num_outputs: 1,
        aspect_ratio: "9:16"
      }
    );

    if (output && output[0]) {
      const imageUrl = output[0];
      cache[key] = imageUrl;
      await saveCache(cache);
      return NextResponse.json({ url: imageUrl });
    } else {
      throw new Error("Empty output from Replicate");
    }

  } catch (error: any) {
    console.error("Step5 image endpoint error:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}
