import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Step1Brief.tsx sends field named "audio", handle both "audio" and "file"
    const file = (formData.get("audio") || formData.get("file")) as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "Aucun fichier audio fourni." },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === "your_groq_api_key_here") {
      // No API key — return mock
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json({
        text: "Je veux créer une marque d'huile d'argan bio premium haut de gamme à Taroudant.",
      });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileForGroq = new File([buffer], "audio.webm", { type: file.type || "audio/webm" });

    const transcription = await groq.audio.transcriptions.create({
      file: fileForGroq,
      model: "whisper-large-v3",
      language: "fr",
      response_format: "json",
    });

    return NextResponse.json({ text: transcription.text });

  } catch (error: any) {
    console.error("Speech transcription failed:", error);
    // Fallback so UI doesn't break
    return NextResponse.json({
      text: "",
      error: "Transcription échouée. Réessayez.",
    });
  }
}