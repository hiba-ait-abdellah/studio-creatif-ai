


"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";

export default function Step3BrandDNA() {
  const { generatedBrand, nextStep, prevStep, selectedSlogan, setSelectedSlogan, briefText } = useStudioStore();

  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [allSlogans, setAllSlogans] = useState<string[]>([]);
  const [allPalettes, setAllPalettes] = useState<Array<{ name: string; hex: string; variant: string }>>([]);
  const [isLoadingAssets, setIsLoadingAssets] = useState(false);
  const [showAllSlogans, setShowAllSlogans] = useState(false);
  const [showAllPalettes, setShowAllPalettes] = useState(false);
  const [activeVariant, setActiveVariant] = useState<string>("Original");

  if (!generatedBrand) {
    return (
      <div className="text-center py-12">
        <p style={{ color: "var(--text-secondary)" }}>Aucune marque générée. Revenez en arrière.</p>
        <button onClick={prevStep} className="mt-4 px-6 py-2 rounded-full border"
          style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>
          Retour
        </button>
      </div>
    );
  }

  const { brandDNA } = generatedBrand;
  const brandName = generatedBrand.brandName || briefText?.split(" ").slice(0, 2).join(" ") || "Votre Marque";
  const tagline = generatedBrand.tagline || null;

  // Fetch 20 slogans + 20 palettes on mount
  const fetchAssets = async () => {
    setIsLoadingAssets(true);
   try {
      const res = await fetch("/api/generate-brand-assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName,
          tone: brandDNA.tone,
          baseColors: brandDNA.palette,          // already in Zustand
          baseSlogans: brandDNA.slogans,          // already in Zustand — no new Groq call
        }),
      });





      const data = await res.json();
      if (data.slogans) setAllSlogans(data.slogans);
      if (data.palettes) setAllPalettes(data.palettes);
    }
     catch (e) {
      console.error("Assets fetch failed:", e);
    } finally {
      setIsLoadingAssets(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  // Which slogans to show
  const displayedSlogans = showAllSlogans
    ? allSlogans.length > 0 ? allSlogans : brandDNA.slogans
    : (allSlogans.length > 0 ? allSlogans : brandDNA.slogans).slice(0, 3);

  // Which palettes to show — filter by active variant or show all
  const basePaletteToShow = brandDNA.palette; // always show original 4 first
  const variantNames = [...new Set(allPalettes.map((p) => p.variant))];
  const filteredPalettes = activeVariant === "Toutes"
    ? allPalettes
    : allPalettes.filter((p) => p.variant === activeVariant);
  const displayedPalettes = showAllPalettes ? allPalettes : basePaletteToShow;

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto py-10 flex flex-col gap-10"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* ── HEADER ── */}
      <motion.div variants={itemVariants} className="text-center">
        <span className="text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full"
          style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}>
          ✦ Étape 03 — ADN de Marque
        </span>
        <motion.h1
          className="mt-5 font-bold leading-none tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 7vw, 5rem)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {brandName}
        </motion.h1>
        {tagline && (
          <motion.p className="mt-3 text-xl italic"
            style={{ fontFamily: "var(--font-display)", color: "var(--brand)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            « {tagline} »
          </motion.p>
        )}
      </motion.div>

      {/* ── SLOGANS ── */}
      <motion.div id="slogans-container" variants={itemVariants}>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
            ✦ Vos slogans{allSlogans.length > 0 ? ` (${allSlogans.length})` : ""}
          </p>
          <div className="flex items-center gap-2">
            {isLoadingAssets && (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <RefreshCw size={12} style={{ color: "var(--brand)" }} />
              </motion.div>
            )}
            {allSlogans.length > 3 && (
              <button
                onClick={() => setShowAllSlogans((v) => !v)}
                className="flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-all"
                style={{ background: "var(--bg-surface)", color: "var(--text-secondary)", border: "1px solid var(--border-default)" }}
              >
                {showAllSlogans ? <><ChevronUp size={11} /> Réduire</> : <><ChevronDown size={11} /> Voir les {allSlogans.length}</>}
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {displayedSlogans.map((slogan, idx) => (
              <motion.button
                key={slogan + idx}
                onClick={() => setSelectedSlogan(slogan)}
                className="w-full text-left px-6 py-5 rounded-2xl transition-all duration-200 relative"
                style={{
                  background: selectedSlogan === slogan ? "var(--brand-subtle)" : "var(--bg-elevated)",
                  border: `2px solid ${selectedSlogan === slogan ? "var(--brand)" : "var(--border-subtle)"}`,
                  borderLeft: `4px solid ${selectedSlogan === slogan ? "var(--brand)" : "var(--border-default)"}`,
                }}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ delay: Math.min(idx * 0.05, 0.5) }}
                whileHover={{ x: 4 }}
              >
                <span className="absolute top-4 right-5 text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-xl italic pr-8"
                  style={{ fontFamily: "var(--font-display)", color: selectedSlogan === slogan ? "var(--brand)" : "var(--text-primary)" }}>
                  {slogan}
                </p>
                {selectedSlogan === slogan && (
                  <span className="text-xs mt-1 block" style={{ color: "var(--brand)" }}>✓ Slogan sélectionné</span>
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── PALETTE ── */}
      <motion.div id="palette-container" variants={itemVariants}>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
            ✦ Votre palette{allPalettes.length > 0 ? ` (${allPalettes.length} variations)` : ""}
          </p>
          {allPalettes.length > 0 && (
            <button
              onClick={() => setShowAllPalettes((v) => !v)}
              className="flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-all"
              style={{ background: "var(--bg-surface)", color: "var(--text-secondary)", border: "1px solid var(--border-default)" }}
            >
              {showAllPalettes ? <><ChevronUp size={11} /> Palette originale</> : <><ChevronDown size={11} /> Voir les {allPalettes.length} variations</>}
            </button>
          )}
        </div>

        {/* Variant filter tabs — only when expanded */}
        <AnimatePresence>
          {showAllPalettes && variantNames.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 mb-4 overflow-hidden"
            >
              {["Toutes", ...variantNames].map((v) => (
                <button
                  key={v}
                  onClick={() => setActiveVariant(v)}
                  className="text-xs px-3 py-1.5 rounded-full transition-all"
                  style={{
                    background: activeVariant === v ? "var(--brand)" : "var(--bg-surface)",
                    color: activeVariant === v ? "#fff" : "var(--text-secondary)",
                    border: `1px solid ${activeVariant === v ? "var(--brand)" : "var(--border-default)"}`,
                  }}
                >
                  {v}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={showAllPalettes ? "all" + activeVariant : "base"}
            className="flex gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {(showAllPalettes
              ? (activeVariant === "Toutes" ? allPalettes : filteredPalettes)
              : displayedPalettes
            ).map((color, idx) => (
              <motion.button
                key={(color as any).hex + idx}
                onClick={() => copyHex((color as any).hex)}
                className="flex flex-col items-center gap-2 group"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: Math.min(idx * 0.04, 0.8), type: "spring", stiffness: 300, damping: 18 }}
                whileHover={{ scale: 1.12 }}
                title={`Copier ${(color as any).hex}`}
              >
                <div className="relative rounded-full shadow-lg"
                  style={{
                    width: showAllPalettes ? "48px" : "64px",
                    height: showAllPalettes ? "48px" : "64px",
                    backgroundColor: (color as any).hex,
                    border: "3px solid var(--border-subtle)",
                    boxShadow: `0 4px 20px ${(color as any).hex}50`
                  }}>
                  <AnimatePresence>
                    {copiedHex === (color as any).hex && (
                      <motion.div
                        className="absolute inset-0 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.45)" }}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Check size={16} color="white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <span className="text-xs font-semibold text-center max-w-[60px] leading-tight"
                  style={{ color: "var(--text-primary)", fontSize: showAllPalettes ? "10px" : "12px" }}>
                  {color.name?.split(" ").slice(0, 2).join(" ")}
                </span>
                <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)", fontSize: "10px" }}>
                  {(color as any).hex}
                </span>
                {showAllPalettes && (color as any).variant && (
                  <span className="text-[9px] px-2 py-0.5 rounded-full"
                    style={{ background: "var(--bg-surface)", color: "var(--text-tertiary)" }}>
                    {(color as any).variant}
                  </span>
                )}
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
                  style={{ color: "var(--brand)", fontSize: "10px" }}>
                  <Copy size={9} />copier
                </span>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        {isLoadingAssets && allPalettes.length === 0 && (
          <div className="flex gap-4 mt-2">
            {[0,1,2,3].map((i) => (
              <motion.div key={i} className="w-16 h-16 rounded-full"
                style={{ background: "var(--bg-surface)" }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }} />
            ))}
          </div>
        )}
      </motion.div>

      {/* ── TON DE MARQUE ── */}
      <motion.div id="brand-tone-container" variants={itemVariants}
        className="p-8 rounded-3xl relative overflow-hidden text-center"
        style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full opacity-10 pointer-events-none"
          style={{ background: "var(--brand)", filter: "blur(50px)" }} />
        <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--text-tertiary)" }}>
          ✦ Le ton de votre marque
        </p>
        <motion.p className="text-3xl md:text-4xl font-bold mb-5"
          style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}>
          {brandDNA.tone || "—"}
        </motion.p>
        <motion.span
          className="inline-block px-8 py-3 rounded-full text-sm font-medium"
          style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}
          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200 }}>
          ✦ {brandDNA.tone || "—"} ✦
        </motion.span>
      </motion.div>

      {/* ── CTA ── */}
      <motion.div variants={itemVariants} className="flex justify-between items-center pt-2">
        <button onClick={prevStep} className="px-6 py-3 rounded-full text-sm transition-all"
          style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}>
          ← Retour
        </button>
        <motion.button
          id="dna-next-btn"
          onClick={nextStep}
          className="px-8 py-4 rounded-full text-base font-semibold text-white"
          style={{ background: "var(--brand)", fontFamily: "var(--font-ui)" }}
          whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(249,115,22,0.4)" }}
          whileTap={{ scale: 0.97 }}>
          Voir mon identité visuelle →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}