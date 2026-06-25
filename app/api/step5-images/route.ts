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
  retries = 3
): Promise<string[]> {
  if (!replicate) throw new Error("Replicate not configured");
  
  for (let i = 0; i < retries; i++) {
    try {
      const output = await replicate.run(model as `${string}/${string}`, { input });
      return output as string[];
    } catch (err: any) {
      const status = err?.response?.status;
      const retryAfter = parseInt(err?.response?.headers?.get?.("retry-after") || "10");

      if (status === 429 && i < retries - 1) {
        console.log(`⏳ Rate limited - waiting ${retryAfter}s before retry ${i + 1}/${retries - 1}...`);
        await new Promise((r) => setTimeout(r, retryAfter * 1000));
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
Context:
- Brand Name: ${brandName}
- Brand Tone: ${brandTone}
- Brand Positioning: ${positioning}
- Scene: ${label}
- Gesture: ${gesture}
- Voiceover: ${voiceover}

Create a visually descriptive, concrete English sentence that visualizes exactly what this scene narrates. Focus on a single premium visual subject, action, and setting. Keep it descriptive, realistic, and commercial-style, suitable for image generation prompts. Do NOT include style parameters (no quality buzzwords, no aspect ratios, no rendering engines). Max 25 words.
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
    const { brand, scenes } = body;

    if (!brand || !scenes || !Array.isArray(scenes)) {
      return NextResponse.json({ error: "Brand and scenes are required" }, { status: 400 });
    }

    const cache = await getCache();
    let cacheUpdated = false;

    // First, map keys to see what is already cached
    const resultUrls: (string | null)[] = [];
    const jobs: Promise<{ index: number; url: string | null; key: string }>[] = [];

    scenes.forEach((scene, index) => {
      const key = getCacheKey(scene, brand);
      if (cache[key]) {
        resultUrls[index] = cache[key];
      } else {
        resultUrls[index] = null; // placeholder for async job
        // Push a job to generate
        const job = (async () => {
          try {
            if (!replicate) {
              console.log("Replicate client not initialized (missing token)");
              return { index, url: null, key };
            }

            console.log(`🎨 Translating and generating image for Scene ${index} (${scene.label})...`);
            const visualDesc = await translateSceneDescription(scene, brand);
            const brandColors = brand.colorPalette && brand.colorPalette.length
              ? `color palette matching ${brand.colorPalette.join(", ")}`
              : "luxury color palette matching the brand";

            // Compose the detailed prompt based on exact prompt specifications
            const prompt = [
              visualDesc,
              brand.audienceEmotion ? `${brand.audienceEmotion} atmosphere` : "",
              brand.brandTone ? `${brand.brandTone} brand tone` : "",
              `brand: ${brand.brandName}`,
              `positioning: ${brand.positioning}`,
              `scene: ${scene.label}`,
              `gesture: ${scene.gesture}`,
              `voiceover: ${scene.voiceover}`,
              brandColors,
              "cinematic lighting",
              "premium composition",
              "realistic photography",
              "vertical 9:16",
              "luxury commercial quality",
              "no text",
              "no logos",
              "no watermark",
              "no UI",
              "no collage",
              "no split screen"
            ].filter(Boolean).join(", ");

            console.log(`🚀 Triggering Replicate for Scene ${index} prompt: "${prompt}"`);
            const output = await runWithRetry(
              "black-forest-labs/flux-schnell",
              {
                prompt,
                num_outputs: 1,
                aspect_ratio: "9:16"
              }
            );

            if (output && output[0]) {
              return { index, url: output[0], key };
            }
          } catch (e) {
            console.error(`Error generating image for scene ${index}:`, e);
          }
          return { index, url: null, key };
        })();
        jobs.push(job);
      }
    });

    if (jobs.length > 0) {
      const jobResults = await Promise.all(jobs);
      jobResults.forEach(({ index, url, key }) => {
        if (url) {
          resultUrls[index] = url;
          cache[key] = url;
          cacheUpdated = true;
        }
      });
    }

    if (cacheUpdated) {
      await saveCache(cache);
    }

    return NextResponse.json({ images: resultUrls });

  } catch (error: any) {
    console.error("Step5 image endpoint error:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}
