// import { NextRequest, NextResponse } from "next/server";
// import Groq from "groq-sdk";

// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// // ─── Local palette expansion (zero tokens) ───────────────────────────────────
// function hexToHsl(hex: string): [number, number, number] {
//   const r = parseInt(hex.slice(1, 3), 16) / 255;
//   const g = parseInt(hex.slice(3, 5), 16) / 255;
//   const b = parseInt(hex.slice(5, 7), 16) / 255;
//   const max = Math.max(r, g, b), min = Math.min(r, g, b);
//   let h = 0, s = 0;
//   const l = (max + min) / 2;
//   if (max !== min) {
//     const d = max - min;
//     s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
//     switch (max) {
//       case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
//       case g: h = ((b - r) / d + 2) / 6; break;
//       case b: h = ((r - g) / d + 4) / 6; break;
//     }
//   }
//   return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
// }

// function hslToHex(h: number, s: number, l: number): string {
//   h = ((h % 360) + 360) % 360;
//   s = Math.max(0, Math.min(100, s));
//   l = Math.max(5, Math.min(95, l));
//   const hs = s / 100, hl = l / 100;
//   const a = hs * Math.min(hl, 1 - hl);
//   const f = (n: number) => {
//     const k = (n + h / 30) % 12;
//     const color = hl - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
//     return Math.round(255 * color).toString(16).padStart(2, "0");
//   };
//   return `#${f(0)}${f(8)}${f(4)}`;
// }

// function expandPalette(baseColors: Array<{ name: string; hex: string; role: string }>): Array<{ name: string; hex: string; variant: string }> {
//   const palettes: Array<{ name: string; hex: string; variant: string }> = [];

//   const variantConfigs = [
//     { label: "Original",    lShift: 0,   sShift: 0   },
//     { label: "Sombre",      lShift: -18, sShift: 5   },
//     { label: "Clair",       lShift: +18, sShift: -5  },
//     { label: "Vibrant",     lShift: 0,   sShift: +20 },
//     { label: "Pastel",      lShift: +25, sShift: -25 },
//   ];

//   // Use primary and secondary as base, generate 4 variants each = 8 per base
//   const bases = baseColors.slice(0, 3); // use first 3 colors

//   bases.forEach((base) => {
//     const [h, s, l] = hexToHsl(base.hex);
//     variantConfigs.forEach((v) => {
//       palettes.push({
//         name: `${base.name} ${v.label}`,
//         hex: hslToHex(h, s + v.sShift, l + v.lShift),
//         variant: v.label,
//       });
//     });

//     // Add complementary (+180 hue)
//     palettes.push({
//       name: `Complémentaire de ${base.name}`,
//       hex: hslToHex(h + 180, s, l),
//       variant: "Complémentaire",
//     });

//     // Add analogous (+30 hue)
//     palettes.push({
//       name: `Analogique de ${base.name}`,
//       hex: hslToHex(h + 30, s, l),
//       variant: "Analogique",
//     });
//   });

//   // Deduplicate and return exactly 20
//   const seen = new Set<string>();
//   return palettes
//     .filter((p) => {
//       if (seen.has(p.hex)) return false;
//       seen.add(p.hex);
//       return true;
//     })
//     .slice(0, 20);
// }

// // ─── Local slogan expansion (zero tokens) ─────────────────────────────────────
// function expandSlogans(base: string[], brandName: string, tone: string): string[] {
//   const expanded: string[] = [...base];

//   // Suffixed variations
//   const suffixes = [".", " — " + brandName, " ✦", " Souss.", " Premium."];
//   base.slice(0, 3).forEach((s, i) => {
//     const clean = s.replace(/[.✦]$/, "").trim();
//     expanded.push(clean + suffixes[i % suffixes.length]);
//   });

//   // Tone-based derivations
//   const toneWords = tone.split(" ").filter((w) => w.length > 4).slice(0, 2);
//   toneWords.forEach((word) => {
//     if (base[0]) expanded.push(`${word.charAt(0).toUpperCase() + word.slice(1)}, sans compromis.`);
//     if (base[1]) expanded.push(`Le ${word.toLowerCase()} comme art de vivre.`);
//   });

//   // Brand name variations
//   if (brandName && brandName.length > 1) {
//     expanded.push(`${brandName}. Rien de moins.`);
//     expanded.push(`L'essence de ${brandName}.`);
//     expanded.push(`Découvrez ${brandName}.`);
//     expanded.push(`${brandName} — l'évidence.`);
//   }

//   // Generic luxury patterns for Souss-Massa
//   expanded.push("Du terroir à l'excellence.");
//   expanded.push("Pur. Rare. Précieux.");
//   expanded.push("L'art de l'origine.");
//   expanded.push("Né du meilleur.");

//   // Deduplicate and return exactly 20
//   const seen = new Set<string>();
//   return expanded
//     .filter((s) => {
//       const k = s.toLowerCase().trim();
//       if (seen.has(k)) return false;
//       seen.add(k);
//       return true;
//     })
//     .slice(0, 20);
// }

// export async function POST(req: NextRequest) {
//   try {
//     const { brief, positioning, brandName, tone, baseColors } = await req.json();

//     if (!brief) {
//       return NextResponse.json({ error: "brief requis" }, { status: 400 });
//     }

//     // Step 1: Ask Groq ONLY for 5 base slogans + 3 base colors (minimal tokens)
//     const completion = await groq.chat.completions.create({
//       model: "llama-3.3-70b-versatile",
//       messages: [
//         {
//           role: "system",
//           content: `Tu es un directeur créatif expert en branding marocain.
// Réponds UNIQUEMENT en JSON valide, sans markdown, sans texte hors JSON.`,
//         },
//         {
//           role: "user",
//           content: `Brief: ${brief}
// Positionnement: ${positioning}
// Nom de marque: ${brandName}
// Ton: ${tone}

// Génère en JSON:
// {
//   "slogans": ["slogan 1 max 5 mots", "slogan 2 max 5 mots", "slogan 3 max 5 mots", "slogan 4 max 5 mots", "slogan 5 max 5 mots"],
//   "baseColors": [
//     {"name": "nom évocateur", "hex": "#XXXXXX", "role": "primaire"},
//     {"name": "nom évocateur", "hex": "#XXXXXX", "role": "secondaire"},
//     {"name": "nom évocateur", "hex": "#XXXXXX", "role": "accent"}
//   ]
// }

// RÈGLES:
// - 5 slogans max 5 mots chacun, percutants, français
// - 3 couleurs cohérentes avec le brief et le positionnement ${positioning}
// - Couleurs harmonieuses entre elles
// - Zéro anglais`,
//         },
//       ],
//       temperature: 0.8,
//       max_tokens: 500,
//     });

//     const raw = completion.choices[0].message.content || "{}";
//     const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

//     let groqResult: any;
//     try {
//       groqResult = JSON.parse(cleaned);
//     } catch {
//       // Fallback if JSON parse fails — use provided baseColors
//       groqResult = {
//         slogans: ["L'essence du terroir.", "Pur et précieux.", "Né pour durer.", "Au-delà du luxe.", "Rare par nature."],
//         baseColors: baseColors || [
//           { name: "Principal", hex: "#F97316", role: "primaire" },
//           { name: "Secondaire", hex: "#D4A017", role: "secondaire" },
//           { name: "Accent", hex: "#5A7A5C", role: "accent" },
//         ],
//       };
//     }

//     // Step 2: Expand locally (zero tokens)
//     const allSlogans = expandSlogans(
//       groqResult.slogans || [],
//       brandName || "",
//       tone || ""
//     );

//     const allPalettes = expandPalette(
//       groqResult.baseColors || baseColors || []
//     );

//     return NextResponse.json({
//       slogans: allSlogans,       // 20 slogans
//       palettes: allPalettes,     // 20 palette variations
//       baseSlogans: groqResult.slogans,
//       baseColors: groqResult.baseColors,
//     });
//   } catch (error) {
//     console.error("generate-brand-assets error:", error);
//     return NextResponse.json({ error: "Génération échouée." }, { status: 500 });
//   }
// }






















// import { NextRequest, NextResponse } from "next/server";

// // ─── HSL helpers (unchanged) ─────────────────────────────────────────────────
// function hexToHsl(hex: string): [number, number, number] {
//   const r = parseInt(hex.slice(1, 3), 16) / 255;
//   const g = parseInt(hex.slice(3, 5), 16) / 255;
//   const b = parseInt(hex.slice(5, 7), 16) / 255;
//   const max = Math.max(r, g, b), min = Math.min(r, g, b);
//   let h = 0, s = 0;
//   const l = (max + min) / 2;
//   if (max !== min) {
//     const d = max - min;
//     s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
//     switch (max) {
//       case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
//       case g: h = ((b - r) / d + 2) / 6; break;
//       case b: h = ((r - g) / d + 4) / 6; break;
//     }
//   }
//   return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
// }

// function hslToHex(h: number, s: number, l: number): string {
//   h = ((h % 360) + 360) % 360;
//   s = Math.max(0, Math.min(100, s));
//   l = Math.max(5, Math.min(95, l));
//   const hs = s / 100, hl = l / 100;
//   const a = hs * Math.min(hl, 1 - hl);
//   const f = (n: number) => {
//     const k = (n + h / 30) % 12;
//     const color = hl - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
//     return Math.round(255 * color).toString(16).padStart(2, "0");
//   };
//   return `#${f(0)}${f(8)}${f(4)}`;
// }

// function expandPalette(
//   baseColors: Array<{ name: string; hex: string; role?: string }>
// ): Array<{ name: string; hex: string; variant: string }> {
//   const palettes: Array<{ name: string; hex: string; variant: string }> = [];
//   const variantConfigs = [
//     { label: "Original",  lShift: 0,   sShift: 0   },
//     { label: "Sombre",    lShift: -18, sShift: 5   },
//     { label: "Clair",     lShift: +18, sShift: -5  },
//     { label: "Vibrant",   lShift: 0,   sShift: +20 },
//     { label: "Pastel",    lShift: +25, sShift: -25 },
//   ];
//   baseColors.slice(0, 3).forEach((base) => {
//     const [h, s, l] = hexToHsl(base.hex);
//     variantConfigs.forEach((v) => {
//       palettes.push({
//         name: `${base.name} ${v.label}`,
//         hex: hslToHex(h, s + v.sShift, l + v.lShift),
//         variant: v.label,
//       });
//     });
//     palettes.push({ name: `Complémentaire de ${base.name}`, hex: hslToHex(h + 180, s, l), variant: "Complémentaire" });
//     palettes.push({ name: `Analogique de ${base.name}`,     hex: hslToHex(h + 30,  s, l), variant: "Analogique" });
//   });
//   const seen = new Set<string>();
//   return palettes.filter((p) => { if (seen.has(p.hex)) return false; seen.add(p.hex); return true; }).slice(0, 20);
// }

// function expandSlogans(base: string[], brandName: string, tone: string): string[] {
//   const expanded: string[] = [...base];
//   const suffixes = [".", " — " + brandName, " ✦", " Souss.", " Premium."];
//   base.slice(0, 3).forEach((s, i) => {
//     const clean = s.replace(/[.✦]$/, "").trim();
//     expanded.push(clean + suffixes[i % suffixes.length]);
//   });
//   const toneWords = tone.split(" ").filter((w) => w.length > 4).slice(0, 2);
//   toneWords.forEach((word) => {
//     if (base[0]) expanded.push(`${word.charAt(0).toUpperCase() + word.slice(1)}, sans compromis.`);
//     if (base[1]) expanded.push(`Le ${word.toLowerCase()} comme art de vivre.`);
//   });
//   if (brandName?.length > 1) {
//     expanded.push(`${brandName}. Rien de moins.`);
//     expanded.push(`L'essence de ${brandName}.`);
//     expanded.push(`Découvrez ${brandName}.`);
//     expanded.push(`${brandName} — l'évidence.`);
//   }
//   expanded.push("Du terroir à l'excellence.");
//   expanded.push("Pur. Rare. Précieux.");
//   expanded.push("L'art de l'origine.");
//   expanded.push("Né du meilleur.");
//   const seen = new Set<string>();
//   return expanded.filter((s) => { const k = s.toLowerCase().trim(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 20);
// }

// export async function POST(req: NextRequest) {
//   try {
//     // NO GROQ CALL — uses data already generated by /api/generate
//     const { brief, positioning, brandName, tone, baseColors, baseSlogans } = await req.json();

//     if (!baseSlogans || !baseColors) {
//       return NextResponse.json({ error: "baseSlogans and baseColors required" }, { status: 400 });
//     }

//     const allSlogans  = expandSlogans(baseSlogans, brandName || "", tone || "");
//     const allPalettes = expandPalette(baseColors);

//     return NextResponse.json({
//       slogans:     allSlogans,   // 20
//       palettes:    allPalettes,  // 20
//       baseSlogans,
//       baseColors,
//     });
//   } catch (error) {
//     console.error("generate-brand-assets error:", error);
//     return NextResponse.json({ error: "Expansion échouée." }, { status: 500 });
//   }
// }







import { NextRequest, NextResponse } from "next/server";

function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s));
  l = Math.max(5, Math.min(95, l));
  const hs = s / 100, hl = l / 100;
  const a = hs * Math.min(hl, 1 - hl);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = hl - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function expandPalette(
  baseColors: Array<{ name: string; hex: string; role?: string }>
): Array<{ name: string; hex: string; variant: string }> {
  const palettes: Array<{ name: string; hex: string; variant: string }> = [];
  const variants = [
    { label: "Original",  lShift: 0,   sShift: 0   },
    { label: "Sombre",    lShift: -18, sShift: 5   },
    { label: "Clair",     lShift: +18, sShift: -5  },
    { label: "Vibrant",   lShift: 0,   sShift: +20 },
    { label: "Pastel",    lShift: +25, sShift: -25 },
  ];
  baseColors.slice(0, 3).forEach((base) => {
    const [h, s, l] = hexToHsl(base.hex);
    variants.forEach((v) => {
      palettes.push({ name: `${base.name} ${v.label}`, hex: hslToHex(h, s + v.sShift, l + v.lShift), variant: v.label });
    });
    palettes.push({ name: `Complémentaire de ${base.name}`, hex: hslToHex(h + 180, s, l), variant: "Complémentaire" });
    palettes.push({ name: `Analogique de ${base.name}`,     hex: hslToHex(h + 30,  s, l), variant: "Analogique"     });
  });
  const seen = new Set<string>();
  return palettes
    .filter((p) => { if (seen.has(p.hex)) return false; seen.add(p.hex); return true; })
    .slice(0, 20);
}

function expandSlogans(base: string[], brandName: string, tone: string): string[] {
  const expanded = [...base];
  const suffixes = [".", ` — ${brandName}`, " ✦", " Souss.", " Premium."];
  base.slice(0, 3).forEach((s, i) => {
    expanded.push(s.replace(/[.✦]$/, "").trim() + suffixes[i % suffixes.length]);
  });
  tone.split(" ").filter((w) => w.length > 4).slice(0, 2).forEach((word) => {
    if (base[0]) expanded.push(`${word.charAt(0).toUpperCase() + word.slice(1)}, sans compromis.`);
    if (base[1]) expanded.push(`Le ${word.toLowerCase()} comme art de vivre.`);
  });
  if (brandName?.length > 1) {
    expanded.push(`${brandName}. Rien de moins.`);
    expanded.push(`L'essence de ${brandName}.`);
    expanded.push(`Découvrez ${brandName}.`);
    expanded.push(`${brandName} — l'évidence.`);
  }
  expanded.push("Du terroir à l'excellence.", "Pur. Rare. Précieux.", "L'art de l'origine.", "Né du meilleur.");
  const seen = new Set<string>();
  return expanded
    .filter((s) => { const k = s.toLowerCase().trim(); if (seen.has(k)) return false; seen.add(k); return true; })
    .slice(0, 20);
}

export async function POST(req: NextRequest) {
  try {
    // NO GROQ CALL — receives already-generated data from Zustand via Step3
    const { brandName, tone, baseColors, baseSlogans } = await req.json();

    if (!baseSlogans?.length || !baseColors?.length) {
      return NextResponse.json({ error: "baseSlogans and baseColors required" }, { status: 400 });
    }

    return NextResponse.json({
      slogans:     expandSlogans(baseSlogans, brandName || "", tone || ""),
      palettes:    expandPalette(baseColors),
      baseSlogans,
      baseColors,
    });
  } catch (error) {
    console.error("generate-brand-assets error:", error);
    return NextResponse.json({ error: "Expansion échouée." }, { status: 500 });
  }
}