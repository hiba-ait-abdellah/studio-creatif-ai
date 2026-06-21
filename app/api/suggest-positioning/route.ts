import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const SYSTEM_PROMPT = `
Tu es un expert en stratégie de marque et positionnement.

L'utilisateur a écrit un brief pour son produit/service.

Tu dois proposer 3 POSITIONNEMENTS STRATÉGIQUES différents et pertinents pour ce brief.

RÈGLES STRICTES :
1. Retourne UNIQUEMENT du JSON valide — zéro texte avant ou après
2. Les 3 positionnements doivent être DISTINCTS et adaptés au brief
3. Chaque titre doit être court (2-4 mots max)
4. Chaque description doit être impactante (max 8 mots)
5. Utilise des emojis pertinents pour chaque positionnement

FORMAT JSON OBLIGATOIRE :
{
  "options": [
    {
      "id": "positioning1",
      "emoji": "🏆",
      "title": "Titre Court",
      "description": "Description percutante et courte"
    },
    {
      "id": "positioning2",
      "emoji": "⚽",
      "title": "Titre Court",
      "description": "Description percutante et courte"
    },
    {
      "id": "positioning3",
      "emoji": "🌍",
      "title": "Titre Court",
      "description": "Description percutante et courte"
    }
  ]
}

EXEMPLES DE POSITIONNEMENTS VALIDES :
- Pour un club de foot: "Elite Performance", "Esprit Communautaire", "Vision Internationale"
- Pour huile d'argan: "Luxe Premium", "Terroir Authentique", "Bien-Être Naturel"
- Pour surf camp: "Aventure Pure", "Lifestyle Océanique", "Éco-Évasion"

Les IDs doivent être en minuscules avec tirets (ex: "elite-performance")
`;

export async function POST(req: NextRequest) {
  try {
    const { brief, sector } = await req.json();

    if (!brief || brief.length < 15) {
      return NextResponse.json({ error: "Brief trop court" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { 
          role: "user", 
          content: `Brief du projet:\n${brief}\n\nSecteur: ${sector || "non spécifié"}\n\nPropose 3 positionnements stratégiques distincts et pertinents.` 
        }
      ],
      temperature: 0.75,
      max_tokens: 600
    });

    const raw = completion.choices[0].message.content || "{}";
    const cleaned = raw
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    
    const result = JSON.parse(cleaned);

    // Validation
    if (!result.options || !Array.isArray(result.options) || result.options.length !== 3) {
      throw new Error("Invalid response format");
    }

    // Ensure proper ID format
    result.options = result.options.map((opt: any, idx: number) => ({
      ...opt,
      id: opt.id || `positioning-${idx + 1}`,
    }));

    return NextResponse.json(result);

  } catch (error: any) {
    console.error("Positioning suggestion error:", error);
    
    // Fallback options
    return NextResponse.json({
      options: [
        { 
          id: "premium", 
          emoji: "✨", 
          title: "Haut de Gamme", 
          description: "Élégance, exclusivité, prestige" 
        },
        { 
          id: "authentic", 
          emoji: "🏺", 
          title: "Artisanal", 
          description: "Patrimoine, savoir-faire, authenticité" 
        },
        { 
          id: "eco-chic", 
          emoji: "🌿", 
          title: "Éco-Chic", 
          description: "Durabilité, naturel, modernité" 
        },
      ]
    });
  }
}