# 🎨 DESIGN SYSTEM — Studio Créatif
## "De l'idée brute à la marque complète en 3 minutes"
> Version 1.0 | Souss-Massa AI Brand Generator

---

## 🧠 PHILOSOPHY & AESTHETIC DIRECTION

**Tone**: Luxury-Craft meets Digital-Raw. Think a Moroccan artisan who learned to code.
**Feel**: Heavy editorial typography, warm organic textures, precise geometric layouts.
**NOT**: Generic SaaS purple gradients. NOT cookie-cutter dashboards. NOT another boring AI tool.
**YES**: A tool that feels alive. Warm. Powerful. Rooted in Moroccan identity.

The design must feel like it was built by a world-class Parisian design studio
that deeply respects Moroccan heritage. Every pixel intentional.

---

## 🎨 COLOR TOKENS

### Primary — Moroccan Orange Fire
```css
--color-primary-50:  #FFF4ED;
--color-primary-100: #FFE4CC;
--color-primary-200: #FFC499;
--color-primary-300: #FF9A5C;
--color-primary-400: #FF6B1A;
--color-primary-500: #F97316;   /* MAIN ORANGE — Brand anchor */
--color-primary-600: #EA6007;
--color-primary-700: #C24D06;
--color-primary-800: #9A3D0A;
--color-primary-900: #7C330D;
```

### Neutral — Sand & Charcoal
```css
--color-neutral-0:   #FFFFFF;
--color-neutral-50:  #FAFAF8;   /* Warm white — like Moroccan plaster */
--color-neutral-100: #F4F3EF;
--color-neutral-200: #E8E6DF;
--color-neutral-300: #D4D0C6;
--color-neutral-400: #A8A49A;
--color-neutral-500: #7A7670;
--color-neutral-600: #57534E;
--color-neutral-700: #3D3A35;
--color-neutral-800: #292520;   /* Deep warm charcoal */
--color-neutral-900: #141210;
--color-neutral-950: #0A0907;   /* Near black */
```

### Accent — Saffron & Terracotta
```css
--color-accent-gold:      #D4A017;   /* Moroccan gold */
--color-accent-terracotta:#C1440E;   /* Terracotta earth */
--color-accent-sage:      #5A7A5C;   /* Atlas cedar green */
--color-accent-sand:      #E8D5B0;   /* Sahara sand */
```

### Semantic
```css
--color-success: #22C55E;
--color-warning: #EAB308;
--color-error:   #EF4444;
--color-info:    #3B82F6;
```

---

## 🌓 LIGHT MODE TOKENS

```css
[data-theme="light"] {
  /* Backgrounds */
  --bg-base:        #FAFAF8;     /* Warm off-white — main bg */
  --bg-surface:     #F4F3EF;     /* Cards, panels */
  --bg-elevated:    #FFFFFF;     /* Elevated cards */
  --bg-overlay:     rgba(20,18,16,0.6);

  /* Borders */
  --border-subtle:  #E8E6DF;
  --border-default: #D4D0C6;
  --border-strong:  #A8A49A;

  /* Text */
  --text-primary:   #141210;
  --text-secondary: #57534E;
  --text-tertiary:  #7A7670;
  --text-inverse:   #FAFAF8;

  /* Brand */
  --brand:          #F97316;
  --brand-hover:    #EA6007;
  --brand-subtle:   #FFF4ED;
  --brand-text:     #C24D06;

  /* Shadows */
  --shadow-sm:   0 1px 3px rgba(20,18,16,0.08), 0 1px 2px rgba(20,18,16,0.06);
  --shadow-md:   0 4px 16px rgba(20,18,16,0.10), 0 2px 6px rgba(20,18,16,0.06);
  --shadow-lg:   0 20px 60px rgba(20,18,16,0.12), 0 8px 24px rgba(20,18,16,0.08);
  --shadow-xl:   0 40px 100px rgba(20,18,16,0.15);
  --shadow-glow: 0 0 40px rgba(249,115,22,0.25);
}
```

---

## 🌑 DARK MODE TOKENS

```css
[data-theme="dark"] {
  /* Backgrounds */
  --bg-base:        #0A0907;     /* Near black warm */
  --bg-surface:     #141210;     /* Cards */
  --bg-elevated:    #1C1A17;     /* Elevated cards */
  --bg-overlay:     rgba(10,9,7,0.8);

  /* Borders */
  --border-subtle:  #1C1A17;
  --border-default: #292520;
  --border-strong:  #3D3A35;

  /* Text */
  --text-primary:   #FAFAF8;
  --text-secondary: #A8A49A;
  --text-tertiary:  #7A7670;
  --text-inverse:   #141210;

  /* Brand */
  --brand:          #F97316;
  --brand-hover:    #FB923C;
  --brand-subtle:   rgba(249,115,22,0.12);
  --brand-text:     #FB923C;

  /* Shadows */
  --shadow-sm:   0 1px 3px rgba(0,0,0,0.3);
  --shadow-md:   0 4px 16px rgba(0,0,0,0.4);
  --shadow-lg:   0 20px 60px rgba(0,0,0,0.5);
  --shadow-xl:   0 40px 100px rgba(0,0,0,0.6);
  --shadow-glow: 0 0 60px rgba(249,115,22,0.30);
}
```

---

## 🔤 TYPOGRAPHY

### Font Stack
```css
/* Display — Moroccan editorial weight */
--font-display: 'Playfair Display', 'Cormorant Garamond', Georgia, serif;

/* UI — Clean modern humanist */
--font-ui: 'DM Sans', 'Plus Jakarta Sans', sans-serif;

/* Mono — Technical details */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### Scale
```css
--text-xs:   0.75rem;    /* 12px */
--text-sm:   0.875rem;   /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg:   1.125rem;   /* 18px */
--text-xl:   1.25rem;    /* 20px */
--text-2xl:  1.5rem;     /* 24px */
--text-3xl:  1.875rem;   /* 30px */
--text-4xl:  2.25rem;    /* 36px */
--text-5xl:  3rem;       /* 48px */
--text-6xl:  3.75rem;    /* 60px */
--text-7xl:  4.5rem;     /* 72px */
--text-8xl:  6rem;       /* 96px */
```

### Usage Rules
- **Hero headings**: `font-display`, bold, tight letter-spacing (-0.02em)
- **Section titles**: `font-display`, medium
- **Body text**: `font-ui`, regular, 1.6 line-height
- **Labels/Badges**: `font-ui`, semibold, uppercase, 0.08em tracking
- **Numbers/HEX codes**: `font-mono`

---

## 📐 SPACING & LAYOUT

```css
--space-1:  0.25rem;   /* 4px */
--space-2:  0.5rem;    /* 8px */
--space-3:  0.75rem;   /* 12px */
--space-4:  1rem;      /* 16px */
--space-5:  1.25rem;   /* 20px */
--space-6:  1.5rem;    /* 24px */
--space-8:  2rem;      /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
--space-32: 8rem;      /* 128px */

--radius-sm:  6px;
--radius-md:  12px;
--radius-lg:  20px;
--radius-xl:  32px;
--radius-full: 9999px;
```

---

## 🧩 COMPONENT SPECS

### Buttons
```
PRIMARY BUTTON
  bg: var(--brand)
  text: white
  padding: 14px 28px
  radius: var(--radius-full)
  font: font-ui, semibold, 15px
  hover: scale(1.02) + shadow-glow
  active: scale(0.98)
  transition: all 200ms cubic-bezier(0.34, 1.56, 0.64, 1)  ← spring bounce

SECONDARY BUTTON
  bg: transparent
  border: 1.5px solid var(--border-default)
  text: var(--text-primary)
  hover: border-color: var(--brand), text: var(--brand)

GHOST BUTTON
  bg: transparent
  text: var(--text-secondary)
  hover: bg: var(--bg-surface)
```

### Cards
```
BASE CARD
  bg: var(--bg-elevated)
  border: 1px solid var(--border-subtle)
  radius: var(--radius-lg)
  padding: var(--space-6)
  shadow: var(--shadow-md)
  hover: shadow: var(--shadow-lg), translateY(-2px)
  transition: 300ms ease

POSITIONING CARD (Step 2 — the 3 choices)
  height: 280px
  bg: gradient from var(--bg-elevated) to var(--bg-surface)
  border: 2px solid transparent
  hover border: 2px solid var(--brand)
  selected: border: 2px solid var(--brand), shadow: var(--shadow-glow)
  has: large emoji/icon (80px), title (font-display), description
  cursor: pointer
```

### Step Progress Bar
```
  7 dots or line segments
  inactive: var(--border-default) 
  active: var(--brand)
  completed: var(--brand) with checkmark
  animation: slide + fade on transition
```

### Color Swatch
```
  circle: 48px diameter
  border: 3px solid var(--border-subtle)
  HEX code below: font-mono, text-sm
  hover: scale(1.1), show tooltip
```

### Timer Bar
```
  full-width bar at top of screen
  height: 4px
  bg: var(--brand)
  animates left to right over 180 seconds
  glow effect: box-shadow: 0 0 10px var(--brand)
```

---

## ✨ ANIMATION TOKENS

```css
/* Timing */
--ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-smooth:  cubic-bezier(0.4, 0, 0.2, 1);
--ease-in:      cubic-bezier(0.4, 0, 1, 1);
--ease-out:     cubic-bezier(0, 0, 0.2, 1);

/* Duration */
--duration-fast:   150ms;
--duration-normal: 300ms;
--duration-slow:   600ms;
--duration-xslow:  1000ms;
```

### Key Animations (use sparingly)
```
PAGE TRANSITION: Fade + slide up (translateY 20px → 0, opacity 0→1, 400ms)
CARD APPEAR: Staggered (each card: delay += 100ms)
STEP REVEAL: Slide in from right + fade
SLOGAN TEXT: Character-by-character reveal (Framer Motion)
PALETTE REVEAL: Swatches pop in with spring bounce, staggered
3D MODEL: Continuous slow rotation (20s loop), pause on hover
RESULT APPEAR: Scale from 0.95 → 1 + fade in
```

---

## 🗂️ FILE & FOLDER STRUCTURE

```
studio-creatif/
├── app/
│   ├── layout.tsx          ← ThemeProvider + fonts
│   ├── page.tsx            ← Step 1: Brief Express
│   ├── globals.css         ← All CSS tokens above
│   └── api/
│       ├── generate/
│       │   └── route.ts    ← Main orchestrator (Groq + Replicate)
│       ├── speech/
│       │   └── route.ts    ← Groq Whisper STT
│       └── export/
│           └── route.ts    ← PDF generation + QR
├── components/
│   ├── ui/                 ← shadcn components
│   ├── steps/
│   │   ├── Step1Brief.tsx
│   │   ├── Step2Positioning.tsx
│   │   ├── Step3BrandDNA.tsx
│   │   ├── Step4VisualStudio.tsx
│   │   ├── Step5SocialScript.tsx
│   │   └── Step6Export.tsx
│   ├── ThreeScene.tsx      ← React Three Fiber 3D
│   ├── TimerBar.tsx
│   ├── ThemeToggle.tsx
│   └── StepProgress.tsx
├── lib/
│   ├── groq.ts
│   ├── replicate.ts
│   ├── mockData.ts         ← 15 fallback cases
│   └── pdfGenerator.ts
├── data/
│   └── mockCases/          ← 15 JSON files
├── public/
│   └── models/
│       ├── bottle.gltf
│       └── jar.gltf
└── .env.local
```

---

## 📦 DEPENDENCIES (package.json)

```json
{
  "dependencies": {
    "next": "14.2.x",
    "react": "^18",
    "react-dom": "^18",
    "typescript": "^5",

    "framer-motion": "^11",
    "three": "^0.165.0",
    "@react-three/fiber": "^8.16",
    "@react-three/drei": "^9.105",

    "groq-sdk": "^0.3.3",
    "replicate": "^0.31.1",

    "jspdf": "^2.5.1",
    "html2canvas": "^1.4.1",
    "qrcode": "^1.5.3",
    "qrcode.react": "^3.1.0",

    "tailwindcss": "^3.4",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.383.0",
    "next-themes": "^0.3.0",

    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-toast": "^1.1.5",

    "zustand": "^4.5.2",
    "axios": "^1.6.8"
  },
  "devDependencies": {
    "@types/three": "^0.165.0",
    "@types/qrcode": "^1.5.5",
    "autoprefixer": "^10",
    "postcss": "^8"
  }
}
```

---

## 🔐 .env.local FILE

```env
# ═══════════════════════════════════
# GROQ — Speech to Text + LLM
# Get key: https://console.groq.com
# ═══════════════════════════════════
GROQ_API_KEY=your_groq_api_key_here

# ═══════════════════════════════════
# REPLICATE — Image Generation
# Get key: https://replicate.com/account/api-tokens
# ═══════════════════════════════════
REPLICATE_API_TOKEN=r8_egUC5kc8TpnVDIFrTgTBPRzpE1mcSfO2cRWST

# ═══════════════════════════════════
# APP CONFIG
# ═══════════════════════════════════
NEXT_PUBLIC_APP_URL=http://localhost:3000
API_TIMEOUT_MS=12000
NEXT_PUBLIC_DEFAULT_THEME=dark
```

---

## 🛡️ FALLBACK MOCK DATA STRUCTURE

Each of the 15 mock JSON files follows this shape:

```json
{
  "id": "argan-premium",
  "sector": "cosmétique",
  "keywords": ["argan", "huile", "bio", "cosmétique", "taroudant"],
  "positioning": "premium",
  "brandDNA": {
    "slogans": [
      "L'or liquide du Souss.",
      "Pure. Précieuse. Marocaine.",
      "Taroudant dans chaque goutte."
    ],
    "palette": [
      { "name": "Or Souss", "hex": "#D4A017" },
      { "name": "Nuit Atlas", "hex": "#1A1410" },
      { "name": "Sable Sahara", "hex": "#E8D5B0" },
      { "name": "Orange Terroir", "hex": "#F97316" }
    ],
    "tone": "Élégant et ancré dans le terroir",
    "modelType": "bottle"
  },
  "posterImageUrl": "/data/mockCases/argan-premium/poster.jpg",
  "labelImageUrl": "/data/mockCases/argan-premium/label.jpg",
  "socialScript": {
    "opening": "Gros plan sur une goutte d'huile dorée tombant sur la peau.",
    "gestures": ["Verser lentement l'huile", "Masser la peau en cercles", "Sourire caméra"],
    "voiceover": "Mn Taroudant, l'argan li kayen f qlbek...",
    "hashtags": ["#ArganeMaroc", "#SoussMassa", "#BioMaroc", "#TaroudantGold", "#HuileArgan"]
  }
}
```

---

## 🎯 DESIGN DO's AND DON'Ts

### ✅ DO
- Use `Playfair Display` for all big titles — it's editorial and luxury
- Use warm near-black (#0A0907) not pure black (#000000)
- Use warm off-white (#FAFAF8) not pure white (#FFFFFF)
- Add subtle grain texture to backgrounds (SVG filter)
- Use `cubic-bezier(0.34, 1.56, 0.64, 1)` for all button interactions (spring)
- Make the 3D model the visual centerpiece of Step 4
- Keep the timer bar always visible — it creates urgency
- Use generous spacing — breathe

### ❌ DON'T
- Don't use purple, blue, or teal as primary colors
- Don't use Inter or Roboto fonts
- Don't use flat shadows
- Don't animate everything — choose 3-4 key moments
- Don't use generic card grids — make layouts editorial
- Don't forget the fallback mock data logic
- Don't block the main thread with heavy API calls
