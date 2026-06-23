"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useStudioStore } from "../store/useStudioStore";

const STEP_CONFIG: Record<number, { target: string; hint: string }> = {
  1: { target: "[data-step1-target], #brief-textarea, #start-wizard-btn", hint: "Start here" },
  2: { target: "[data-step2-target], #positioning-options-container", hint: "Choose your style" },
  3: { target: "[data-step3-target], #slogans-container, #dna-next-btn", hint: "Continue" },
  4: { target: "#download-poster-btn", hint: "Export" },
  5: { target: "[data-step5-target], #script-next-btn, #phone-mockup-container", hint: "Preview video" },
  6: { target: "[data-step6-target], #download-pdf-btn, #qr-code-container", hint: "Download PDF" },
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
          const isRightSide = centerX > window.innerWidth / 2;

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
            <div className="bg-[#0f0e0c]/90 border border-neutral-800/80 backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest text-[#e8510a] uppercase shadow-md mb-1.5 font-mono select-none">
              {config.hint}
            </div>

            {/* Premium Moroccan Robot Pointer */}
            <div className="w-[64px] h-[64px] relative">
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
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
