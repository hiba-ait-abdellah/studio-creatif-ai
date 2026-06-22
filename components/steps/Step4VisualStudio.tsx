


"use client";

import { useStudioStore } from "../../store/useStudioStore";
import dynamic from "next/dynamic";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const ThreeScene = dynamic(() => import("../ThreeScene"), { ssr: false });

export default function Step4VisualStudio() {
  // --- FIX: Get the correct selectedSlogan from the store ---
  const { generatedBrand, selectedSlogan, nextStep, prevStep } = useStudioStore();

  if (!generatedBrand) {
    return <div className="text-center py-12">Génération en cours...</div>;
  }

  const { brandDNA, posterImageUrl, labelImageUrl, brandName } = generatedBrand;
  
  // --- FIX: Use the globally selected slogan, or fallback to the first one ---
  const posterSlogan = selectedSlogan || brandDNA.slogans[0] || "";

  const handleDownloadPoster = async () => {
    // This is for downloading the background image. A full poster download would require html2canvas.
    if (!posterImageUrl) return;
    const response = await fetch(posterImageUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${generatedBrand.id}-affiche-background.png`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto py-8">
      <div className="text-center">
        <span className="text-xs font-mono uppercase tracking-wider text-[var(--brand)]">Étape 04</span>
        <h2 className="text-4xl font-display font-semibold mt-2">L'Atelier Visuel Live</h2>
        <p className="text-[var(--text-secondary)] text-sm mt-1">Votre produit prend vie en 3D et en affiche publicitaire</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* LEFT: 3D Packaging */}
        <motion.div id="packaging-3d-container" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="flex flex-col gap-4">
          <h3 className="text-xl font-display font-semibold">Votre packaging</h3>
          <div className="bg-[var(--bg-elevated)] rounded-[20px] border border-[var(--border-subtle)] overflow-hidden shadow-lg">
            <ThreeScene modelType={brandDNA.modelType} labelUrl={labelImageUrl} paletteColors={brandDNA.palette} />
          </div>
        </motion.div>

        {/* RIGHT: Poster */}
        <motion.div id="poster-container" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-semibold">Votre affiche</h3>
            <button id="download-poster-btn" onClick={handleDownloadPoster} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors">
              <Download size={14} />
              Télécharger l'image
            </button>
          </div>

          <div className="relative group bg-[var(--bg-surface)] rounded-[20px] border border-[var(--border-subtle)] overflow-hidden shadow-lg aspect-square">
            {posterImageUrl ? (
              <>
                <Image src={posterImageUrl} alt="Affiche produit" fill className="object-cover" unoptimized />
                <div className="absolute inset-0 flex flex-col p-6 md:p-8 text-white bg-gradient-to-t from-black/50 via-black/10 to-transparent">
                  <div className="flex justify-between items-start w-full">
                    <h3 className="font-display text-5xl md:text-6xl font-bold leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                      {brandName}
                    </h3>
                    <div className="text-xs uppercase bg-black/30 backdrop-blur-sm text-white font-mono px-3 py-1.5 rounded-full border border-white/20">
                      Prêt à publier
                    </div>
                  </div>
                  <div className="mt-auto">
                    <p className="font-display text-2xl md:text-3xl italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                      « {posterSlogan} »
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="animate-pulse text-[var(--text-tertiary)] text-sm">Génération en cours...</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <button onClick={prevStep} className="px-6 py-2.5 rounded-full border border-[var(--border-default)] hover:border-[var(--brand)]">
          ← Retour
        </button>
        <button id="studio-next-btn" onClick={nextStep} className="px-8 py-2.5 rounded-full bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white font-medium">
          Voir le script réseaux sociaux →
        </button>
      </div>
    </div>
  );
}