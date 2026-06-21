import { NextRequest, NextResponse } from "next/server";
import groq from "@/lib/groq";

const SYSTEM_PROMPT = `
Tu es un expert en classification de secteurs d'activité au Maroc.

Analyse le brief et retourne UNIQUEMENT du JSON valide :

{
  "sector": "nom du secteur principal",
  "confidence": 0.0 à 1.0,
  "suggestedCategory": "catégorie si elle n'existe pas encore",
  "reasoning": "pourquoi ce secteur en 1 phrase"
}

Exemples de secteurs existants :
- cosmétique, artisanat, mode, agriculture, tourisme, boisson, bien-être, gastronomie, tech

Si le brief ne correspond à AUCUN secteur existant, propose une "suggestedCategory" originale.
`;

export async function POST(req: NextRequest) {
  try {
    const { brief } = await req.json();

    if (!brief || brief.length < 10) {
      return NextResponse.json({ error: "Brief trop court" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Brief:\n${brief}\n\nClassifie ce projet.` }
      ],
      temperature: 0.3,
      max_tokens: 300
    });

    const raw = completion.choices[0].message.content || "{}";
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const result = JSON.parse(cleaned);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Classify error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}