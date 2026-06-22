
"use client";

import { useStudioStore } from "../../store/useStudioStore";
import axios from "axios";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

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
        // Keep default fallback options
      } finally {
        setIsLoadingOptions(false);
      }
    };

    fetchPositioning();
  }, []); // Only run once on mount (uses brief from store)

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

  // Loading state for AI positioning suggestions
  if (isLoadingOptions) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles size={48} style={{ color: "var(--brand)" }} />
        </motion.div>
        <h2 className="text-2xl font-display font-semibold">L'IA analyse votre brief...</h2>
        <p className="text-[var(--text-secondary)] max-w-sm">
          Génération de positionnements stratégiques personnalisés
        </p>
      </div>
    );
  }

  // Brand generation loading state
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 gap-4">
        <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-[var(--brand)]"></div>
        <h2 className="text-2xl font-display font-semibold">L'IA crée votre marque...</h2>
        <p className="text-[var(--text-secondary)] max-w-sm">
          Analyse du brief, génération des slogans, création de la palette et de l'identité visuelle. Veuillez patienter.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto py-8">
      <div className="text-center">
        <span className="text-xs font-mono uppercase tracking-wider text-[var(--brand)]">Étape 02</span>
        <h2 className="text-4xl font-display font-semibold mt-2">Choisissez votre Direction</h2>
        <p className="text-[var(--text-secondary)] text-sm mt-1">
          Ce choix définira l'âme visuelle et le message de votre marque.
        </p>
        
        {/* Show AI badge if options were generated successfully */}
        {!optionsError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full text-xs"
            style={{ 
              background: "var(--brand-subtle)", 
              color: "var(--brand)",
              border: "1px solid var(--brand)"
            }}
          >
            <Sparkles size={12} />
            Positionnements générés par l'IA pour votre brief
          </motion.div>
        )}
      </div>

      <div id="positioning-options-container" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {options.map((opt, idx) => (
          <motion.div
            key={opt.id}
            onClick={() => handleGenerate(opt.id)}
            className="p-6 rounded-[20px] border-2 flex flex-col items-center text-center cursor-pointer transition-all duration-300"
            style={{
              background: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)"
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.5 }}
            whileHover={{
              y: -8,
              borderColor: "var(--brand)",
              boxShadow: "0 10px 30px -10px rgba(249, 115, 22, 0.2)"
            }}
          >
            <div className="text-6xl mb-4">{opt.emoji}</div>
            <h3 className="font-display font-semibold text-xl text-[var(--text-primary)]">
              {opt.title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
              {opt.description}
            </p>
          </motion.div>
        ))}
      </div>
      
      <div className="text-center mt-6">
        <button 
          id="positioning-back-btn"
          onClick={prevStep} 
          className="px-6 py-2 rounded-full text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          ← Retour au brief
        </button>
      </div>
    </div>
  );
}