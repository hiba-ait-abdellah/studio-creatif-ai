


import Groq from "groq-sdk"
import { File } from "buffer"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

const SYSTEM_PROMPT = `
Tu es un directeur créatif senior dans une agence de branding de luxe.
Tu lis le brief en ENTIER et tu respectes TOUTES les interdictions mentionnées.

RÈGLES ABSOLUES :
1. Réponds UNIQUEMENT en JSON valide — zéro texte hors JSON, zéro markdown
2. RESPECTE ABSOLUMENT toutes les INTERDICTIONS mentionnées dans le brief
3. Si le brief dit "aucun mot X" — le mot X ne doit apparaître NULLE PART dans le JSON
4. Si le brief dit "aucun nom contenant Y" — le brandName ne doit pas contenir Y
5. Si le brief dit "slogans max N mots" — chaque slogan doit avoir EXACTEMENT N mots ou moins
6. Pour la voiceover, génère un objet avec "fr" (français ultra-premium de 10-25 mots, poétique et engageant) et "darija" (pure adaptation marocaine naturelle écrite en alphabet latin/Arabizi). La version Darija doit être fluide, percutante, et sonner comme le script d'un spot publicitaire lu par un artiste voix-off marocain professionnel. Évite absolument les traductions littérales mot-à-mot du français, la syntaxe robotique et l'insertion forcée ou aléatoire de mots isolés comme 'wach', 'zwin', 'dyal', 'kayen', 'bghit' sans contexte grammatical naturel. Assure-toi que le ton et l'émotion marketing de la version française sont parfaitement transposés en Darija authentique.
7. Le tone doit être une phrase COMPLÈTE de 5 à 8 mots
8. Les hashtags doivent être 8 éléments SÉPARÉS dans un tableau

STYLE :
- Évocation sensorielle et poétique
- Jamais de marketing générique
- Luxe discret, précision chirurgicale
`

function cleanJSON(text: string): string {
  return text
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim()
}

function containsEnglish(obj: any): boolean {
  const forbidden = ["the", "and", "luxury", "brand", "coffee", "night", "beauty", "glow", "soft"]
  const text = JSON.stringify(obj).toLowerCase()
  return forbidden.some(w => text.includes(` ${w} `) || text.startsWith(w))
}

// Extract interdictions from brief text
function extractInterdictions(brief: string): string[] {
  const lines = brief.split('\n')
  const interdictions: string[] = []
  let inInterdictions = false
  
  for (const line of lines) {
    const lower = line.toLowerCase().trim()
    if (lower.includes('interdiction') || lower.includes('interdit') || lower.includes('aucun')) {
      inInterdictions = true
    }
    if (inInterdictions && lower.startsWith('aucun')) {
      interdictions.push(line.trim())
    }
    if (inInterdictions && line.trim() === '' && interdictions.length > 0) {
      inInterdictions = false
    }
  }
  return interdictions
}

export async function generateBrandDNA(brief: string, positioning: string) {
  const interdictions = extractInterdictions(brief)
  const interdictionsText = interdictions.length > 0
    ? `\n\nINTERDICTIONS STRICTES — VIOLATION = ÉCHEC :\n${interdictions.map(i => `- ${i}`).join('\n')}\n`
    : ''

  const userPrompt = `
Brief produit:
${brief}

Positionnement: ${positioning}
${interdictionsText}
Génère l'identité de marque en JSON strict :

{
  "brandName": "1-2 mots UNIQUES qui respectent toutes les interdictions ci-dessus",
  "tagline": "phrase poétique max 4 mots",
  
  "slogans": [
    "max 4 mots — respecte les interdictions",
    "max 4 mots — respecte les interdictions", 
    "max 4 mots — respecte les interdictions",
    "max 4 mots — respecte les interdictions",
    "max 4 mots — respecte les interdictions"
  ],
  "palette": [
    {"name": "nom évocateur", "hex": "#XXXXXX", "role": "primaire"},
    {"name": "nom évocateur", "hex": "#XXXXXX", "role": "secondaire"},
    {"name": "nom évocateur", "hex": "#XXXXXX", "role": "accent"},
    {"name": "nom évocateur", "hex": "#XXXXXX", "role": "neutre"}
  ],
  "tone": "phrase COMPLÈTE de 5 à 8 mots décrivant l'âme de la marque",
  "moodWords": ["mot1", "mot2", "mot3", "mot4", "mot5"],
  "modelType": "bottle ou jar",
  "socialScript": {
    "opening": "description cinématique de la scène d'ouverture, 1-2 phrases immersives",
    "gestures": ["geste précis 1", "geste précis 2", "geste précis 3"],
    "voiceover": {
      "fr": "script de voix off premium en français, captivant et poétique, de 10-25 mots (1-2 phrases max) adapté pour Reels/TikTok, reflétant le brief et le positionnement de la marque",
      "darija": "Pure adaptation en Darija marocain naturel écrit en caractères latins (Arabizi), de 10-25 mots max (1-2 phrases courtes). Doit être fluide, accrocheuse, rythmée pour TikTok/Reels, et digne d'être lue directement par un artiste voix-off marocain dans une publicité haut de gamme. Évite absolument la traduction littérale ou l'utilisation forcée de mots isolés comme 'wach', 'zwin', 'dyal', 'kayen', 'bghit' sans lien grammatical naturel."
    },
    "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5", "#tag6", "#tag7", "#tag8"]
  }
}

VÉRIFICATION FINALE AVANT DE RÉPONDRE :
- Est-ce que brandName viole une interdiction ? Si oui, change-le.
- Est-ce que les slogans dépassent la limite de mots ? Si oui, raccourcis-les.
- Est-ce que les hashtags contiennent des mots interdits ? Si oui, change-les.
- Est-ce que tone est une phrase complète de 5-8 mots ? Si non, complète-la.
- Est-ce qu'il y a exactement 8 hashtags séparés ? Si non, complète le tableau.
- Est-ce qu'un artiste voix-off marocain lirait naturellement la version Darija dans une publicité ? Si ce n'est pas le cas ou si elle sonne robotique, adapte-la pour qu'elle soit authentique.`

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    temperature: 0.72,
    max_tokens: 2000
  })

  const raw = completion.choices[0].message.content || "{}"
  const cleaned = cleanJSON(raw)

  let parsed: any
  try {
    parsed = JSON.parse(cleaned)
  } catch (e) {
    console.error("JSON parse failed:", cleaned)
    throw new Error("Invalid JSON from Groq")
  }

  // Auto-fix hashtags if concatenated
  if (parsed.socialScript?.hashtags) {
    const tags = parsed.socialScript.hashtags
    if (tags.length === 1 && typeof tags[0] === "string" && tags[0].includes("#", 1)) {
      parsed.socialScript.hashtags = tags[0]
        .split("#")
        .filter(Boolean)
        .map((t: string) => `#${t.trim()}`)
    }
  }

  // Auto-fix slogans that are too long (> 6 words as safety net)
  if (parsed.slogans) {
    parsed.slogans = parsed.slogans.map((s: string) => {
      const words = s.trim().split(/\s+/)
      return words.length > 6 ? words.slice(0, 5).join(' ') + '.' : s
    })
  }

  // Retry if English detected
  if (containsEnglish(parsed)) {
    console.log("English detected, retrying...")
    const retry = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt + "\n\nATTENTION: Ta réponse précédente contenait des mots anglais. Corrige TOUT en français." }
      ],
      temperature: 0.6,
      max_tokens: 2000
    })
    const retryRaw = retry.choices[0].message.content || "{}"
    try {
      parsed = JSON.parse(cleanJSON(retryRaw))
    } catch {
      // keep original if retry fails
    }
  }

  return parsed
}

export async function transcribeAudio(audioBuffer: Buffer, mimeType: string) {
  const transcription = await groq.audio.transcriptions.create({
    file: new File([audioBuffer], "audio.webm", { type: mimeType }),
    model: "whisper-large-v3",
    language: "fr"
  })
  return transcription.text
}

export default groq