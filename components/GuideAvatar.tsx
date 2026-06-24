"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useStudioStore } from "../store/useStudioStore";

const STEP_CONFIG: Record<number, { target: string; hint: string; message: string; preferredSide?: "left" | "right" }> = {
  1: {
    target: "[data-step1-target], #brief-textarea, #start-wizard-btn",
    hint: "BRIEF",
    message: "Décrivez votre projet pour lancer la création."
  },

  2: {
    target: "[data-step2-target], #positioning-options-container",
    hint: "POSITIONNEMENT",
    message: "Choisissez la direction qui correspond à votre vision."
  },

  3: {
    target: "[data-step3-target], #slogans-container, #dna-next-btn",
    hint: "SLOGAN",
    message: "Sélectionnez le slogan qui représente votre marque."
  },

  4: {
    target: "#download-poster-btn",
    hint: "AFFICHE 3D",
    message: "Téléchargez votre affiche 3D prête à partager."
  },

  5: {
    target: "#phone-mockup-container",
    hint: "APERÇU VIDÉO",
    message: "Découvrez votre première vidéo promotionnelle.",
    preferredSide: "left"
  },

  6: {
    target: "[data-step6-target], #download-pdf-btn, #qr-code-container",
    hint: "BRAND KIT",
    message: "Récupérez votre brand kit complet."
  },
};

export default function GuideAvatar() {
  const { currentStep, isGuideEnabled } = useStudioStore();
  const [coords, setCoords] = useState<{ x: number; y: number; isRightSide: boolean } | null>(null);

  useEffect(() => {
    if (!isGuideEnabled) {
      setCoords(null);
      return;
    }

    const config = STEP_CONFIG[currentStep];
    if (!config) {
      setCoords(null);
      return;
    }

    const updatePosition = () => {
      const el = document.querySelector(config.target);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const centerX = rect.left + rect.width / 2;
          let isRightSide = centerX > window.innerWidth / 2;
          if (config.preferredSide === "left") {
            isRightSide = true;
          } else if (config.preferredSide === "right") {
            isRightSide = false;
          }

          let x = rect.right + 12;
          if (isRightSide) {
            x = rect.left - 12 - 64; // offset by avatar width
          }
          let y = rect.top + rect.height / 2 - 32; // centered vertically relative to 64px height

          // Safe bounds within viewport layout
          x = Math.max(16, Math.min(x, window.innerWidth - 80));
          y = Math.max(16, Math.min(y, window.innerHeight - 80));

          setCoords({ x, y, isRightSide });
          return;
        }
      }
      setCoords(null);
    };

    updatePosition();

    // Scroll and resize adjustments
    window.addEventListener("resize", updatePosition, { passive: true });
    window.addEventListener("scroll", updatePosition, { passive: true });

    // Poll every 100ms to instantly update when step options animate or load
    const interval = setInterval(updatePosition, 100);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
      clearInterval(interval);
    };
  }, [currentStep, isGuideEnabled]);

  const config = STEP_CONFIG[currentStep];
  if (!isGuideEnabled || !coords || !config) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      <AnimatePresence>
        <motion.div
          key={`guide-${currentStep}`}
          initial={{ opacity: 0, scale: 0.8, x: coords.x, y: coords.y }}
          animate={{
            opacity: 1,
            scale: 1,
            x: coords.x,
            y: coords.y,
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 20,
          }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Minimalist Glassmorphic Hint Tooltip Bubble */}
            <div className="bg-bg-elevated/90 border border-border-default backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest text-brand uppercase shadow-md mb-1.5 font-mono select-none">
              {config.hint}
            </div>

            <div className="flex items-center justify-center">
              {/* Premium Moroccan Robot Pointer wrapper */}
              <div className="w-[64px] h-[64px] relative shrink-0">
                <Image
                  src="/avatar.png"
                  alt="Guide Assistant"
                  fill
                  sizes="64px"
                  style={{
                    objectFit: "contain",
                    transform: `scaleX(${coords.isRightSide ? -1 : 1})`,
                    transition: "transform 0.3s ease",
                  }}
                  priority
                  className="filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
                />

                {/* Floating Speech Bubble next to Avatar */}
                <motion.div
                  key={`helper-bubble-${currentStep}`}
                  initial={{ opacity: 0, x: coords.isRightSide ? 8 : -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`hidden sm:block absolute top-1/2 -translate-y-1/2 max-w-[190px] w-max bg-bg-elevated border border-border-default px-3.5 py-2.5 rounded-2xl shadow-md text-[11px] font-sans text-text-secondary leading-normal backdrop-blur-md text-left select-none ${
                    coords.isRightSide ? "right-[calc(100%+14px)]" : "left-[calc(100%+14px)]"
                  }`}
                >
                  {config.message}

                  {/* Speech Bubble Arrow Tail */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-bg-elevated border-border-default ${
                      coords.isRightSide
                        ? "-right-[5px] border-t border-r"
                        : "-left-[5px] border-b border-l"
                    }`}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
