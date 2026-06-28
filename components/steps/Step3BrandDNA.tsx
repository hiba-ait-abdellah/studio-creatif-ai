"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";

function AmbientBlobs() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* High-Contrast Liquid Smoke Blend Layer from Step 2 */}
      <div className="absolute inset-0 filter blur-[90px] opacity-75 mix-blend-screen">
        {/* Asymmetrical rotating smoke 1 */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.15, 0.9, 1],
            x: [0, 60, -30, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[450px] h-[350px] rounded-full bg-gradient-to-tr from-neutral-200/25 via-neutral-300/15 to-transparent"
        />
        {/* Asymmetrical rotating smoke 2 */}
        <motion.div
          animate={{
            rotate: [180, -180],
            scale: [1.1, 0.9, 1.25, 1.1],
            x: [0, -50, 60, 0],
            y: [0, 50, -40, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[400px] rounded-full bg-gradient-to-bl from-neutral-300/20 via-neutral-100/10 to-transparent"
        />
        {/* Asymmetrical rotating smoke 3 */}
        <motion.div
          animate={{
            rotate: [0, -360],
            scale: [0.9, 1.1, 0.85, 0.9],
            x: [0, 30, -50, 0],
            y: [0, 60, -30, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-1/3 w-[380px] h-[380px] rounded-full bg-gradient-to-br from-neutral-200/15 via-neutral-100/8 to-transparent"
        />
      </div>
    </div>
  );
}

export default function Step3BrandDNA() {
  const { generatedBrand, nextStep, prevStep, selectedSlogan, setSelectedSlogan, briefText } = useStudioStore();

  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [allSlogans, setAllSlogans] = useState<string[]>([]);
  const [allPalettes, setAllPalettes] = useState<Array<{ name: string; hex: string; variant: string }>>([]);
  const [isLoadingAssets, setIsLoadingAssets] = useState(false);
  const [showAllSlogans, setShowAllSlogans] = useState(false);
  const [showAllPalettes, setShowAllPalettes] = useState(false);
  const [activeVariant, setActiveVariant] = useState<string>("Original");

  // targetIndex is a float representing continuous position on the 3D wheel
  const [targetIndex, setTargetIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const lastWheelTime = useRef(0);
  const interactionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
      if (Array.isArray(data.slogans)) {
        setAllSlogans(data.slogans.filter(Boolean));
      }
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

  // Create a single clean array of slogans
  const safeSlogans = useMemo(() => {
    const base = allSlogans.length > 0 ? allSlogans : brandDNA.slogans;
    return (base || [])
      .filter(Boolean)
      .filter((s) => typeof s === "string")
      .map((s) => s.trim());
  }, [allSlogans, brandDNA.slogans]);

  // Which slogans to show (memoized to avoid dependency loop)
  const displayedSlogans = useMemo(() => {
    return showAllSlogans ? safeSlogans : safeSlogans.slice(0, 3);
  }, [showAllSlogans, safeSlogans]);

  // Ensure selected slogan always exists
  useEffect(() => {
    if (safeSlogans.length > 0) {
      if (!selectedSlogan || !safeSlogans.includes(selectedSlogan)) {
        setSelectedSlogan(safeSlogans[0]);
      }
    } else {
      if (selectedSlogan) {
        setSelectedSlogan("");
      }
    }
  }, [safeSlogans, selectedSlogan, setSelectedSlogan]);

  // Which palettes to show — filter by active variant or show all
  const basePaletteToShow = brandDNA.palette; // always show original 4 first
  const variantNames = [...new Set(allPalettes.map((p) => p.variant))];
  const filteredPalettes = activeVariant === "Toutes"
    ? allPalettes
    : allPalettes.filter((p) => p.variant === activeVariant);
  const displayedPalettes = showAllPalettes ? allPalettes : basePaletteToShow;

  const n = displayedSlogans.length;

  const activeIndex = Math.max(
    0,
    displayedSlogans.indexOf(selectedSlogan || "")
  );

  // Sync targetIndex when selectedSlogan changes (e.g., initial load or manual selection)
  useEffect(() => {
    if (selectedSlogan) {
      const idx = displayedSlogans.indexOf(selectedSlogan);
      if (idx !== -1 && idx !== Math.round(targetIndex)) {
        setTargetIndex(idx);
      }
    }
  }, [selectedSlogan, displayedSlogans]);

  const nextSlogan = () => {
    const nextVal = Math.round(targetIndex) + 1;
    setTargetIndex(nextVal);
    const idx = ((nextVal % n) + n) % n;
    const slogan = displayedSlogans[idx];
    if (slogan) {
      setSelectedSlogan(slogan);
    }
  };

  const prevSlogan = () => {
    const nextVal = Math.round(targetIndex) - 1;
    setTargetIndex(nextVal);
    const idx = ((nextVal % n) + n) % n;
    const slogan = displayedSlogans[idx];
    if (slogan) {
      setSelectedSlogan(slogan);
    }
  };

  const nextSloganRef = useRef(nextSlogan);
  const prevSloganRef = useRef(prevSlogan);
  useEffect(() => {
    nextSloganRef.current = nextSlogan;
    prevSloganRef.current = prevSlogan;
  });

  const triggerInteractionPause = () => {
    setIsInteracting(true);
    if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
    interactionTimeoutRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 6000); // Resume auto-rotation after 6 seconds of no input
  };

  // Auto-rotation system
  useEffect(() => {
    if (isInteracting || n <= 1) return;
    const interval = setInterval(() => {
      nextSloganRef.current();
    }, 5000);
    return () => clearInterval(interval);
  }, [isInteracting, n]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        triggerInteractionPause();
        prevSloganRef.current();
      } else if (e.key === "ArrowRight") {
        triggerInteractionPause();
        nextSloganRef.current();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Mouse wheel rotation support
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current > 400) {
      triggerInteractionPause();
      if (e.deltaY > 0) {
        nextSlogan();
      } else if (e.deltaY < 0) {
        prevSlogan();
      }
      lastWheelTime.current = now;
    }
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-140px)] flex flex-col justify-center items-center py-8 font-sans">
      {/* Floating Premium Ambient Lighting Blob (Liquid Smoke from Step 2) */}
      <AmbientBlobs />

      <motion.div
        className="relative z-20 w-full max-w-2xl px-4 flex flex-col gap-10"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* ── HEADER ── */}
        <motion.div variants={itemVariants} className="text-center">
          <span className="text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{ background: "rgba(232,81,10,0.1)", color: "#e8510a", border: "1px solid rgba(232,81,10,0.3)" }}>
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
              style={{ fontFamily: "var(--font-display)", color: "#e8510a" }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              « {tagline} »
            </motion.p>
          )}
        </motion.div>

        {/* ── SLOGANS (3D Interactive Carousel) ── */}
        <motion.div id="slogans-container" variants={itemVariants} className="relative">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              ✦ Vos slogans{safeSlogans.length > 0 ? ` (${safeSlogans.length})` : ""}
            </p>
            <div className="flex items-center gap-2">
              {isLoadingAssets && (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                  <RefreshCw size={12} style={{ color: "#e8510a" }} />
                </motion.div>
              )}
              {safeSlogans.length > 3 && (
                <button
                  onClick={() => {
                    triggerInteractionPause();
                    const nextShowAll = !showAllSlogans;
                    setShowAllSlogans(nextShowAll);
                    const nextList = nextShowAll ? safeSlogans : safeSlogans.slice(0, 3);
                    let newIdx = nextList.indexOf(selectedSlogan || "");
                    if (newIdx === -1) {
                      newIdx = 0;
                      setSelectedSlogan(nextList[0]);
                    }
                    setTargetIndex(newIdx);
                  }}
                  className="flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-all"
                  style={{ background: "var(--bg-surface)", color: "var(--text-secondary)", border: "1px solid var(--border-default)" }}
                >
                  {showAllSlogans ? <><ChevronUp size={11} /> Réduire</> : <><ChevronDown size={11} /> Voir les {safeSlogans.length}</>}
                </button>
              )}
            </div>
          </div>

          <div 
            className="flex items-center justify-between gap-4 w-full relative z-20"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
          >
            {/* Left Button */}
            <button
              onClick={() => {
                triggerInteractionPause();
                prevSlogan();
              }}
              className="p-3.5 rounded-full border border-border-default bg-bg-surface/50 hover:bg-bg-surface hover:border-brand/50 text-text-primary transition-all z-30 shrink-0 shadow-lg"
            >
              ←
            </button>

            {/* Carousel Viewport */}
            <div 
              className="relative flex-1 h-[220px] overflow-hidden" 
              style={{ perspective: 1200 }}
              onWheel={handleWheel}
            >
              <motion.div
                className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragStart={triggerInteractionPause}
                onDrag={(event, info) => {
                  setTargetIndex((prev) => prev - (info.delta.x / 240));
                }}
                onDragEnd={() => {
                  setTargetIndex((prev) => {
                    const finalVal = Math.round(prev);
                    const idx = ((finalVal % n) + n) % n;
                    const slogan = displayedSlogans[idx];
                    if (slogan) {
                      setTimeout(() => setSelectedSlogan(slogan), 0);
                    }
                    return finalVal;
                  });
                }}
              >
                <AnimatePresence>
                  {displayedSlogans.map((slogan, idx) => {
                    if (!slogan) return null;

                    let relativeIndex = idx - targetIndex;
                    const halfN = n / 2;
                    relativeIndex = ((relativeIndex + halfN) % n);
                    if (relativeIndex < 0) relativeIndex += n;
                    relativeIndex -= halfN;

                    const isActive = idx === activeIndex;
                    const isVisible = Math.abs(relativeIndex) <= 1.5;

                    const angleRad = relativeIndex * (90 * Math.PI / 180);

                    return (
                      <motion.div
                        key={slogan + idx}
                        onClick={() => {
                          triggerInteractionPause();
                          setTargetIndex(idx);
                        }}
                        className="absolute w-[280px] sm:w-[350px] p-6 rounded-2xl cursor-pointer flex flex-col justify-between select-none"
                        style={{
                          background: isActive ? "var(--brand-subtle)" : "var(--bg-surface)",
                          border: `1px solid ${isActive ? "var(--brand)" : "var(--border-subtle)"}`,
                          height: "150px",
                          boxShadow: isActive ? "0 10px 30px rgba(232, 81, 10, 0.15)" : "none",
                          pointerEvents: isVisible ? "auto" : "none",
                        }}
                        animate={{
                          x: Math.sin(angleRad) * 240,
                          z: Math.cos(angleRad) * 120 - 120,
                          scale: isActive ? 1.05 : 0.75,
                          opacity: isVisible ? Math.max(0.12, isActive ? 1.0 : 0.4 * Math.max(0, Math.cos(angleRad))) : 0,
                          rotateY: -relativeIndex * 35,
                          zIndex: Math.round(10 - Math.abs(relativeIndex) * 5),
                        }}
                        whileHover={isActive ? {
                          scale: 1.08,
                          y: -2,
                          boxShadow: "0 15px 35px rgba(232, 81, 10, 0.25)"
                        } : undefined}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-[9px] px-2.5 py-1 rounded-full font-mono uppercase bg-[#e8510a] text-white"
                            >
                              Slogan Sélectionné
                            </motion.span>
                          )}
                        </div>
                        <p className="text-base md:text-lg italic leading-snug mt-2 overflow-hidden line-clamp-3 text-ellipsis text-text-primary"
                           style={{ fontFamily: "Georgia, serif" }}>
                          « {slogan} »
                        </p>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right Button */}
            <button
              onClick={() => {
                triggerInteractionPause();
                nextSlogan();
              }}
              className="p-3.5 rounded-full border border-border-default bg-bg-surface/50 hover:bg-bg-surface hover:border-brand/50 text-text-primary transition-all z-30 shrink-0 shadow-lg"
            >
              →
            </button>
          </div>
        </motion.div>

        {/* ── PALETTE (Soft Floating Glass Pills) ── */}
        <motion.div id="palette-container" variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              ✦ Votre palette{allPalettes.length > 0 ? ` (${allPalettes.length} variations)` : ""}
            </p>
            {allPalettes.length > 0 && (
              <button
                onClick={() => {
                  triggerInteractionPause();
                  setShowAllPalettes((v) => !v);
                }}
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
                      background: activeVariant === v ? "#e8510a" : "var(--bg-surface)",
                      color: activeVariant === v ? "#fff" : "var(--text-secondary)",
                      border: `1px solid ${activeVariant === v ? "#e8510a" : "var(--border-default)"}`,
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
              className="flex gap-4 overflow-x-auto pb-4 scrollbar-none py-2 px-1 scroll-smooth flex-nowrap snap-x snap-mandatory"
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
                  className="flex flex-col items-center justify-between p-3 rounded-full border border-border-subtle bg-bg-surface/30 backdrop-blur-md shrink-0 w-24 h-48 relative group snap-center animate-none transition-all duration-300"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: Math.min(idx * 0.04, 0.8), type: "spring", stiffness: 300, damping: 18 }}
                  whileHover={{ 
                    y: -2, 
                    borderColor: (color as any).hex,
                    boxShadow: `0 12px 24px ${(color as any).hex}35` 
                  }}
                  title={`Copier ${(color as any).hex}`}
                >
                  <div className="w-16 h-20 rounded-full relative"
                    style={{
                      backgroundColor: (color as any).hex,
                      boxShadow: `0 4px 12px ${(color as any).hex}30`
                    }}
                  >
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
                  
                  <div className="flex flex-col items-center text-center gap-0.5">
                    <span className="text-[9px] font-mono font-medium truncate max-w-[70px] uppercase text-text-primary">
                      {color.name?.split(" ").slice(0, 2).join(" ")}
                    </span>
                    <span className="text-[8px] font-mono text-text-secondary">
                      {(color as any).hex}
                    </span>
                  </div>

                  {showAllPalettes && (color as any).variant && (
                    <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-bg-surface border border-border-subtle text-text-secondary">
                      {(color as any).variant}
                    </span>
                  )}
                  <span className="text-[9px] font-mono opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[#e8510a]">
                    <Copy size={9} /> copier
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

        {/* ── BRAND TONE BOX (Glassmorphism Wrap) ── */}
        <motion.div id="brand-tone-container" variants={itemVariants}
          className="p-8 rounded-3xl relative overflow-hidden text-center bg-bg-surface/30 border border-border-default backdrop-blur-md"
          style={{
            boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1)"
          }}
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full opacity-10 pointer-events-none"
            style={{ background: "#e8510a", filter: "blur(50px)" }} />
          <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-neutral-400">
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
            style={{ background: "rgba(232,81,10,0.1)", color: "#e8510a", border: "1px solid rgba(232,81,10,0.3)" }}
            initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 200 }}>
            ✦ {brandDNA.tone || "—"} ✦
          </motion.span>
        </motion.div>

        {/* ── CTA BUTTONS ── */}
        <motion.div variants={itemVariants} className="flex justify-between items-center pt-2">
          <button onClick={prevStep} className="px-6 py-3 rounded-full text-sm transition-all"
            style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}>
            ← Retour
          </button>
          <motion.button
            id="dna-next-btn"
            onClick={nextStep}
            className="group px-8 py-4 rounded-full text-base font-semibold text-white flex items-center gap-2 relative transition-all duration-300"
            style={{ backgroundColor: "#e8510a", fontFamily: "var(--font-ui)" }}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 0 30px rgba(232, 81, 10, 0.5)" 
            }}
            whileTap={{ scale: 0.98 }}>
            <span>Voir mon identité visuelle</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}