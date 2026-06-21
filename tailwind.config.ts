import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* ── Font Families ── */
      fontFamily: {
        display: ["'Playfair Display'", "'Cormorant Garamond'", "Georgia", "serif"],
        ui:      ["'DM Sans'", "'Plus Jakarta Sans'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "'Fira Code'", "monospace"],
      },

      /* ── Colors — all Design System tokens ── */
      colors: {
        primary: {
          50:  "#FFF4ED",
          100: "#FFE4CC",
          200: "#FFC499",
          300: "#FF9A5C",
          400: "#FF6B1A",
          500: "#F97316",
          600: "#EA6007",
          700: "#C24D06",
          800: "#9A3D0A",
          900: "#7C330D",
        },
        neutral: {
          0:   "#FFFFFF",
          50:  "#FAFAF8",
          100: "#F4F3EF",
          200: "#E8E6DF",
          300: "#D4D0C6",
          400: "#A8A49A",
          500: "#7A7670",
          600: "#57534E",
          700: "#3D3A35",
          800: "#292520",
          900: "#141210",
          950: "#0A0907",
        },
        accent: {
          gold:       "#D4A017",
          terracotta: "#C1440E",
          sage:       "#5A7A5C",
          sand:       "#E8D5B0",
        },
        success: "#22C55E",
        warning: "#EAB308",
        error:   "#EF4444",
        info:    "#3B82F6",

        /* Semantic theme aliases (for Tailwind usage) */
        "bg-base":       "var(--bg-base)",
        "bg-surface":    "var(--bg-surface)",
        "bg-elevated":   "var(--bg-elevated)",
        "border-subtle": "var(--border-subtle)",
        "border-default":"var(--border-default)",
        "border-strong": "var(--border-strong)",
        "text-primary":  "var(--text-primary)",
        "text-secondary":"var(--text-secondary)",
        "text-tertiary": "var(--text-tertiary)",
        "text-inverse":  "var(--text-inverse)",
        brand: {
          DEFAULT: "var(--brand)",
          hover:   "var(--brand-hover)",
          subtle:  "var(--brand-subtle)",
          text:    "var(--brand-text)",
        },
      },

      /* ── Border Radius ── */
      borderRadius: {
        sm:   "6px",
        md:   "12px",
        lg:   "20px",
        xl:   "32px",
        full: "9999px",
      },

      /* ── Box Shadows — including shadow-glow ── */
      boxShadow: {
        sm:   "0 1px 3px rgba(20,18,16,0.08), 0 1px 2px rgba(20,18,16,0.06)",
        md:   "0 4px 16px rgba(20,18,16,0.10), 0 2px 6px rgba(20,18,16,0.06)",
        lg:   "0 20px 60px rgba(20,18,16,0.12), 0 8px 24px rgba(20,18,16,0.08)",
        xl:   "0 40px 100px rgba(20,18,16,0.15)",
        glow: "var(--shadow-glow)",
      },

      /* ── Animation Timing ── */
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      /* ── Keyframes & Animation ── */
      keyframes: {
        "timer-progress": {
          "0%":   { width: "100%" },
          "100%": { width: "0%" },
        },
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-right": {
          "0%":   { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "timer-progress": "timer-progress 180s linear forwards",
        "fade-up":        "fade-up 400ms var(--ease-smooth) forwards",
        "scale-in":       "scale-in 400ms var(--ease-smooth) forwards",
        "slide-right":    "slide-right 400ms var(--ease-smooth) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
