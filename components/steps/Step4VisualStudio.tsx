"use client";
import { useStudioStore } from "../../store/useStudioStore";
import dynamic from "next/dynamic";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
const ThreeScene = dynamic(() => import("../ThreeScene"), { ssr: false });
function AmbientVisualBlobs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 filter blur-[120px] opacity-40 mix-blend-screen">
        <motion.div
          animate={{
            scale: [1, 1.2, 0.9, 1],
            x: [-100, 100, -50, -100],
            y: [-50, 50, 100, -50],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#e8510a]/20 via-orange-500/10 to-transparent"
        />
        <motion.div
          animate={{
            scale: [1.1, 0.85, 1.2, 1.1],
            x: [100, -100, 50, 100],
            y: [50, -50, -100, 50],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-white/10 via-neutral-400/5 to-transparent"
        />
      </div>
    </div>
  );
}
export default function Step4VisualStudio() {
  const { generatedBrand, selectedSlogan, nextStep, prevStep } = useStudioStore();
  if (!generatedBrand) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 border-2 border-t-transparent border-[#e8510a] rounded-full"
          />
          <p className="text-sm font-mono text-neutral-400 uppercase tracking-wider">Génération en cours...</p>
        </div>
      </div>
    );
  }
  const { brandDNA, posterImageUrl, labelImageUrl, brandName } = generatedBrand;
  const posterSlogan = selectedSlogan || brandDNA.slogans[0] || "";
  const handleDownloadPoster = async () => {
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
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 18
      }
    }
  };
  return (
    <div className="relative w-full min-h-[calc(100vh-140px)] flex flex-col justify-center items-center py-8 font-sans">
      <AmbientVisualBlobs />
      <motion.div
        className="relative z-10 w-full max-w-6xl px-4 flex flex-col gap-12"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants} className="text-center">
          <span className="text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{ background: "rgba(232,81,10,0.1)", color: "#e8510a", border: "1px solid rgba(232,81,10,0.3)" }}>
            ✦ Étape 04 — Atelier Visuel Live
          </span>
          <h1 className="mt-5 font-bold leading-none tracking-tight text-text-primary"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
            L'Atelier Visuel Live
          </h1>
          <p className="mt-3 text-neutral-400 text-sm md:text-base font-mono uppercase tracking-wider">
            Votre produit prend vie en 3D et en affiche publicitaire
          </p>
        </motion.div>
        <div className="flex flex-col lg:flex-row gap-16 items-center justify-center w-full z-10">
          <motion.div
            variants={itemVariants}
            className="lg:flex-[1.25] flex flex-col items-center justify-center relative w-full"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[21.25rem] h-[21.25rem] sm:w-[30rem] sm:h-[30rem] lg:w-[35rem] lg:h-[35rem] rounded-full bg-gradient-to-tr from-[#e8510a]/10 via-[#e8510a]/5 to-transparent filter blur-3xl opacity-75" />
              <div className="absolute bottom-[0.625rem] w-[17.5rem] h-[4.0625rem] sm:w-[23.75rem] sm:h-[5.3125rem] lg:w-[28.75rem] lg:h-[6.25rem] bg-text-primary/[0.02] border border-text-primary/10 rounded-full filter blur-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.1)]"
                style={{ transform: "perspective(800px) rotateX(70deg)" }} />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[23.75rem] sm:max-w-[30rem] lg:max-w-[35rem] h-[25rem] sm:h-[32.5rem] lg:h-[37.5rem] cursor-grab active:cursor-grabbing z-10"
            >
              <ThreeScene modelType={brandDNA.modelType} labelUrl={labelImageUrl} paletteColors={brandDNA.palette} />
            </motion.div>
            <div className="mt-6 text-center z-10">
              <span className="text-[10px] font-mono tracking-widest uppercase text-text-secondary bg-bg-surface/50 border border-border-default px-3.5 py-1.5 rounded-full backdrop-blur-md">
                ✦ Rendu 3D Interactif
              </span>
            </div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="lg:flex-[0.85] flex flex-col items-center justify-center w-full"
          >
            <motion.div
              className="relative w-full max-w-[22.5rem] sm:max-w-[26.25rem] aspect-[3/4] rounded-[24px] border border-border-default bg-bg-surface/40 backdrop-blur-md overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.6),_inset_0_1px_1px_rgba(255,255,255,0.1)]"
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 40px 80px rgba(232,81,10,0.15), inset 0 1px 2px rgba(255,255,255,0.15)"
              }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
              {posterImageUrl ? (
                <>
                  <Image src={posterImageUrl} alt="Affiche produit" fill className="object-cover transition-transform duration-700 group-hover:scale-105" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 mix-blend-multiply pointer-events-none" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_20%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
                  <button
                    id="download-poster-btn"
                    onClick={handleDownloadPoster}
                    className="absolute top-4 right-4 z-30 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-medium tracking-wider uppercase border border-white/20 bg-black/40 hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-md shadow-lg"
                  >
                    <Download size={12} />
                    <span>Exporter</span>
                  </button>
                  <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
                  <div className="absolute inset-0 flex flex-col p-8 sm:p-10 text-white pointer-events-none justify-between">
                    <div className="flex justify-between items-start w-full">
                      <h3 className="font-bold tracking-tight uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] text-white"
                        style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                        {brandName}
                      </h3>
                      <div className="text-[9px] tracking-widest font-mono uppercase bg-white/10 border border-white/20 text-white px-3 py-1.5 rounded-full backdrop-blur-md">
                        PRÊT À PUBLIER
                      </div>
                    </div>
                    <div className="w-full text-center mt-auto">
                      <p className="text-xl sm:text-2xl italic leading-relaxed text-neutral-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] max-w-[95%] mx-auto"
                        style={{ fontFamily: "Georgia, serif" }}>
                        « {posterSlogan} »
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-3 p-6 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-neutral-400 text-sm font-mono uppercase tracking-widest"
                  >
                    Création de l'affiche en cours...
                  </motion.div>
                </div>
              )}
            </motion.div>
            
            <div className="mt-6 text-center z-10">
              <span className="text-[10px] font-mono tracking-widest uppercase text-text-secondary bg-bg-surface/50 border border-border-default px-3.5 py-1.5 rounded-full backdrop-blur-md">
                ✦ Campagne Editoriale
              </span>
            </div>
          </motion.div>
        </div>
        <motion.div variants={itemVariants} className="flex justify-between items-center pt-6 z-20">
          <button onClick={prevStep} className="px-6 py-3 rounded-full text-sm border border-border-default bg-bg-surface/50 hover:bg-bg-surface hover:border-border-strong text-text-secondary hover:text-text-primary transition-all">
            ← Retour
          </button>
          <motion.button
            id="studio-next-btn"
            onClick={nextStep}
            className="group px-8 py-4 rounded-full text-base font-semibold text-white flex items-center gap-2 relative overflow-hidden transition-all duration-300"
            style={{ 
              background: "linear-gradient(135deg, #e8510a 0%, #ff621e 100%)", 
              boxShadow: "0 0 30px rgba(232, 81, 10, 0.4)",
              fontFamily: "var(--font-ui)"
            }}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 0 40px rgba(232, 81, 10, 0.6)" 
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Voir le script réseaux sociaux</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}