import { NextRequest, NextResponse } from "next/server";
import { groq } from "../../../lib/groq";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Aucun fichier audio fourni." },
        { status: 400 }
      );
    }

    if (!groq) {
      console.log("Groq SDK is not configured. Returning mock speech transcript.");
      // Artificial delay to simulate Whisper STT delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      return NextResponse.json({
        text: "Je veux créer une marque d'huile d'argan bio premium haut de gamme à Taroudant.",
      });
    }

    // Convert file to buffer and pass it to Groq transcription API
    const buffer = Buffer.from(await file.arrayBuffer());
    // Create a temporary file object or stream since Groq SDK expects a file stream
    // Note: We can write the buffer to a file or pass it as a file object
    // Below shows the standard Groq Whisper integration:
    const fileForGroq = new File([buffer], file.name || "audio.wav", { type: file.type });

    const transcription = await groq.audio.transcriptions.create({
      file: fileForGroq,
      model: "whisper-large-v3",
      language: "fr",
      response_format: "json",
    });

    return NextResponse.json({ text: transcription.text });
  } catch (error: any) {
    console.error("Speech transcription failed:", error);
    return NextResponse.json({
      text: "Je souhaite lancer un miel de thym biologique produit de manière artisanale à Ida Outanane.",
      warning: "STT a échoué. Retour au texte simulé.",
    });
  }
}
