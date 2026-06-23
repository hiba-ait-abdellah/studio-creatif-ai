"use client";

import { useStudioStore } from "../../store/useStudioStore";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";

interface PositioningOption {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export default function Step2Positioning() {
  const {
    selectedPositioning,
    setSelectedPositioning,
    selectedSector,
    customSectorLabel,
    selectedKeywords,
    briefText,
    isGenerating,
    setIsGenerating,
    setGeneratedBrand,
    nextStep,
    prevStep,
  } = useStudioStore();

  const [options, setOptions] = useState<PositioningOption[]>([
    { id: "premium", emoji: "✨", title: "Haut de Gamme", description: "Élégance, exclusivité, prestige" },
    { id: "authentic", emoji: "🏺", title: "Artisanal", description: "Patrimoine, savoir-faire, authenticité" },
    { id: "eco-chic", emoji: "🌿", title: "Éco-Chic", description: "Durabilité, naturel, modernité" },
  ]);
  
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [optionsError, setOptionsError] = useState(false);

  // Fetch AI-powered positioning on component mount
  useEffect(() => {
    const fetchPositioning = async () => {
      if (!briefText || briefText.length < 15) {
        setIsLoadingOptions(false);
        return;
      }

      setIsLoadingOptions(true);
      setOptionsError(false);

      try {
        const res = await axios.post("/api/suggest-positioning", {
          brief: briefText,
          sector: selectedSector || customSectorLabel || "non spécifié"
        });

        if (res.data.options && Array.isArray(res.data.options) && res.data.options.length === 3) {
          setOptions(res.data.options);
        }
      } catch (error) {
        console.error("Failed to fetch positioning options:", error);
        setOptionsError(true);
      } finally {
        setIsLoadingOptions(false);
      }
    };

    fetchPositioning();
  }, []);

  const handleGenerate = async (positioning: string) => {
    setSelectedPositioning(positioning);
    setIsGenerating(true);

    try {
      const response = await axios.post("/api/generate", {
        sector: selectedSector || customSectorLabel || "default",
        keywords: selectedKeywords,
        positioning: positioning,
        brief: briefText,
      });
      
      setGeneratedBrand(response.data);
      nextStep();
    } catch (err: any) {
      console.error("Generation failed:", err);
      if (err.response && err.response.data) {
        setGeneratedBrand(err.response.data);
        nextStep();
      } else {
        alert("Une erreur critique est survenue. Veuillez réessayer.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-140px)] flex flex-col justify-center items-center py-8 font-sans">
      
      {/* 1. SEAMLESS AMBIENT BACKGROUND & THEME */}
      <div className="fixed inset-0 bg-bg-base pointer-events-none z-0">
        
        {/* High-Contrast Liquid Smoke Blend Layer */}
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
        
        {/* Central Vignette Mask */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,var(--bg-base)_85%)] z-10" />
      </div>

      {/* 2. INTERFACE LAYERING */}
      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        
        <AnimatePresence mode="wait">
          {/* STATE A: LOADING STRATEGIC POSITIONINGS */}
          {isLoadingOptions && (
            <motion.div
              key="loading-options"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center py-20 w-full max-w-md mx-auto"
            >
              <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
                {/* Soft pulse outer ring */}
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-brand/20 bg-brand/5 shadow-[0_0_25px_rgba(249,115,22,0.1)]"
                />
                {/* Rotating dashed ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute w-16 h-16 rounded-full border border-dashed border-brand/60"
                />
                <Sparkles size={24} className="text-brand animate-pulse" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-text-primary mb-3">
                L'IA analyse votre brief...
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed max-w-xs opacity-80">
                Génération de positionnements stratégiques personnalisés d'après vos concepts.
              </p>
            </motion.div>
          )}

          {/* STATE B: BRAND GENERATION LOADER */}
          {!isLoadingOptions && isGenerating && (
            <motion.div
              key="generating-brand"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center py-20 w-full max-w-md mx-auto"
            >
              <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
                {/* Premium rotating loader */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border-2 border-t-brand border-r-transparent border-b-transparent border-l-transparent shadow-[0_0_30px_rgba(249,115,22,0.2)]"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-16 h-16 rounded-full border border-b-brand/40 border-t-transparent border-r-transparent border-l-transparent"
                />
                <span className="text-2xl select-none">🏺</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-text-primary mb-3">
                Création de votre marque...
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed max-w-sm opacity-80">
                Orchestration des slogans, design de la palette chromatique et de l'identité visuelle. Veuillez patienter.
              </p>
            </motion.div>
          )}

          {/* STATE C: NORMAL CHOICE SELECTION VIEW */}
          {!isLoadingOptions && !isGenerating && (
            <motion.div
              key="selection-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-10 w-full"
            >
              {/* Header */}
              <div className="text-center flex flex-col items-center select-none">
                
                {/* Premium Step Micro-Badge */}
                <span className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-elevated border border-border-subtle text-xs font-mono tracking-[0.2em] font-semibold text-text-secondary uppercase mb-4 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  CRÉATION STRATÉGIQUE — ÉTAPE 02
                </span>
                
                <h2 className="text-4xl md:text-5xl font-display font-semibold text-text-primary tracking-tight leading-tight text-glow">
                  Choisissez votre Direction
                </h2>
                <p className="text-text-secondary text-sm max-w-md mt-3 leading-relaxed opacity-80">
                  Ce choix définira l'âme visuelle et le positionnement de votre future marque.
                </p>
                
                {/* Show AI badge if options were generated successfully */}
                {!optionsError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 mt-4 px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider font-semibold border"
                    style={{ 
                      background: "var(--brand-subtle)", 
                      color: "var(--brand)",
                      borderColor: "var(--brand)"
                    }}
                  >
                    <Sparkles size={11} />
                    DIRECTIONS STRATÉGIQUES PERSONNALISÉES PAR L'IA
                  </motion.div>
                )}
              </div>

              {/* Grid Options Container */}
              <div id="positioning-options-container" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {options.map((opt, idx) => (
                  <motion.div
                    key={opt.id}
                    onClick={() => handleGenerate(opt.id)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{
                      y: -6,
                      borderColor: "var(--brand)",
                      boxShadow: "0 15px 30px rgba(249, 115, 22, 0.15)"
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="p-6 rounded-2xl border bg-bg-surface/40 border-border-default backdrop-blur-md flex flex-col items-center text-center cursor-pointer transition-all duration-300"
                  >
                    <div className="text-5xl mb-5 select-none">{opt.emoji}</div>
                    <h3 className="font-display font-semibold text-xl text-text-primary tracking-tight">
                      {opt.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed mt-2 opacity-85">
                      {opt.description}
                    </p>
                  </motion.div>
                ))}
              </div>
              
              {/* Back button */}
              <div className="text-center mt-4">
                <motion.button 
                  id="positioning-back-btn"
                  onClick={prevStep} 
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-text-secondary hover:text-text-primary border border-border-default bg-bg-surface/60 hover:bg-bg-surface/90 transition-all duration-200 shadow-sm"
                >
                  <ArrowLeft size={12} className="text-brand" />
                  <span>Retour au brief</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </div>
  );
}