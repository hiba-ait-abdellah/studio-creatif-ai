"use client";

import React, { useEffect, useState, useRef } from "react";
import { useStudioStore } from "../store/useStudioStore";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Minimize2, Maximize2, Sparkles, HelpCircle } from "lucide-react";

type AvatarPose =
  | "standing"
  | "waving"
  | "crossed"
  | "wink"
  | "pointing"
  | "happy"
  | "thinking"
  | "laptop"
  | "running"
  | "back";

interface GuideSubStep {
  title: string;
  text: string;
  target: string;
  pose: AvatarPose;
}

const POSE_MAP: Record<AvatarPose, { x: string; y: string }> = {
  standing: { x: "0%", y: "0%" },
  waving: { x: "25%", y: "0%" },
  crossed: { x: "50%", y: "0%" },
  wink: { x: "75%", y: "0%" },
  pointing: { x: "100%", y: "0%" },
  happy: { x: "0%", y: "100%" },
  thinking: { x: "25%", y: "100%" },
  laptop: { x: "50%", y: "100%" },
  running: { x: "75%", y: "100%" },
  back: { x: "100%", y: "100%" },
};

const GUIDE_CONFIG: Record<number, GuideSubStep[]> = {
  1: [
    {
      title: "Bienvenue !",
      text: "Bienvenue dans le Studio Créatif ! Je suis votre assistant. Cliquez sur 'Get Started Now' pour lancer la création.",
      target: "#start-wizard-btn",
      pose: "waving",
    },
    {
      title: "Rédigez votre Brief",
      text: "Décrivez votre idée de produit ou de projet. Vous pouvez aussi cliquer sur le microphone pour dicter votre brief à haute voix !",
      target: "#brief-textarea",
      pose: "pointing",
    },
    {
      title: "Exemples de Briefs",
      text: "En panne d'inspiration ? Cliquez sur l'un de ces exemples typiques du Souss-Massa pour pré-remplir votre brief.",
      target: "#quick-examples-container",
      pose: "thinking",
    },
    {
      title: "Secteur d'activité",
      text: "Choisissez votre secteur. Sélectionnez-le manuellement ou utilisez la classification par IA pour le détecter automatiquement.",
      target: "#sector-section-container",
      pose: "pointing",
    },
    {
      title: "Mots-clés suggérés",
      text: "Sélectionnez un ou plusieurs mots-clés qui caractérisent au mieux votre produit.",
      target: "#keywords-container",
      pose: "happy",
    },
    {
      title: "Générer la marque",
      text: "Une fois le brief et le secteur définis, cliquez sur ce bouton pour lancer la génération de votre marque !",
      target: "#generate-brand-btn",
      pose: "wink",
    },
  ],
  2: [
    {
      title: "Choisissez votre Direction",
      text: "Sélectionnez une direction stratégique parmi celles proposées par l'IA. Elle définira l'âme visuelle et le message de votre marque.",
      target: "#positioning-options-container",
      pose: "pointing",
    },
  ],
  3: [
    {
      title: "Choisissez votre Slogan",
      text: "Sélectionnez votre slogan favori parmi les propositions de l'IA. Il sera affiché sur votre affiche publicitaire.",
      target: "#slogans-container",
      pose: "happy",
    },
    {
      title: "Palette de Couleurs",
      text: "Voici les couleurs officielles de votre marque. Cliquez sur n'importe quelle couleur pour copier son code HEX.",
      target: "#palette-container",
      pose: "pointing",
    },
    {
      title: "Le ton de votre marque",
      text: "Ce bloc définit le ton et le style de communication officiel adoptés par votre marque.",
      target: "#brand-tone-container",
      pose: "standing",
    },
    {
      title: "Valider l'ADN",
      text: "Cliquez ici pour valider l'ADN de votre marque et passer à l'atelier visuel en direct.",
      target: "#dna-next-btn",
      pose: "wink",
    },
  ],
  4: [
    {
      title: "Visualisation 3D",
      text: "Voici votre produit en 3D ! Tournez et zoomez dessus avec votre souris ou votre doigt pour l'inspecter sous tous les angles.",
      target: "#packaging-3d-container",
      pose: "pointing",
    },
    {
      title: "Votre Affiche",
      text: "Découvrez votre affiche publicitaire grand format avec votre slogan intégré.",
      target: "#poster-container",
      pose: "happy",
    },
    {
      title: "Télécharger",
      text: "Vous pouvez enregistrer le fond d'écran ou l'affiche de votre produit en cliquant ici.",
      target: "#download-poster-btn",
      pose: "wink",
    },
    {
      title: "Étape suivante",
      text: "Cliquez ici pour générer le script vidéo pour vos réseaux sociaux.",
      target: "#studio-next-btn",
      pose: "running",
    },
  ],
  5: [
    {
      title: "Aperçu de la vidéo",
      text: "Regardez le rendu de votre spot vidéo dans ce simulateur mobile. Cliquez sur Lancer/Pause pour contrôler la lecture.",
      target: "#phone-mockup-container",
      pose: "pointing",
    },
    {
      title: "Lecture Audio Voix Off",
      text: "Cliquez ici pour faire lire le script de voix off à haute voix par notre synthèse vocale en français !",
      target: "#voiceover-container",
      pose: "happy",
    },
    {
      title: "Bande Son & Tempo",
      text: "Découvrez l'identité sonore composée pour votre marque : tempo, texture et instruments recommandés.",
      target: "#soundtrack-container",
      pose: "standing",
    },
    {
      title: "Hashtags & Trends",
      text: "Cliquez sur l'un des hashtags pour le copier et l'ajouter à vos posts sur les réseaux sociaux.",
      target: "#trends-container",
      pose: "wink",
    },
    {
      title: "Exporter le Kit",
      text: "Tout est prêt ! Cliquez ici pour passer à la dernière étape et exporter votre Kit de Marque.",
      target: "#script-next-btn",
      pose: "running",
    },
  ],
  6: [
    {
      title: "QR Code Mobile",
      text: "Scannez ce QR Code pour récupérer instantanément votre kit de marque sur votre smartphone !",
      target: "#qr-code-container",
      pose: "pointing",
    },
    {
      title: "Télécharger le PDF",
      text: "Téléchargez votre charte graphique complète de 2 pages au format PDF haute définition.",
      target: "#download-pdf-btn",
      pose: "happy",
    },
    {
      title: "Charte 3D",
      text: "Survolez ce mockup de téléphone pour le faire pivoter et afficher le résumé de votre style.",
      target: "#floating-phone-container",
      pose: "pointing",
    },
    {
      title: "Recommencer",
      text: "Si vous souhaitez créer une toute nouvelle marque, cliquez ici pour réinitialiser le studio.",
      target: "#reset-all-btn",
      pose: "waving",
    },
  ],
};

export default function InteractiveGuide() {
  const {
    currentStep,
    isGenerating,
    isGuideEnabled,
    isGuideMinimized,
    guideSubStepIndex,
    setGuideEnabled,
    setGuideMinimized,
    setGuideSubStepIndex,
  } = useStudioStore();

  const [rect, setRect] = useState<DOMRect | null>(null);
  const [positionSide, setPositionSide] = useState<"left" | "right">("right");
  const [activeSubSteps, setActiveSubSteps] = useState<GuideSubStep[]>([]);
  const requestRef = useRef<number | null>(null);

  // Compute active sub-steps dynamically based on page layout
  useEffect(() => {
    if (!isGuideEnabled) return;

    const baseSteps = GUIDE_CONFIG[currentStep] || [];

    if (currentStep === 1) {
      const startBtn = document.querySelector("#start-wizard-btn");
      if (!startBtn) {
        // If "Commencer" button is gone, filter out that step
        setActiveSubSteps(baseSteps.filter((s) => s.target !== "#start-wizard-btn"));
        return;
      }
    }

    if (currentStep === 2) {
      if (isGenerating) {
        setActiveSubSteps([
          {
            title: "Génération en cours...",
            text: "L'IA crée votre marque complète : slogans, logo, palettes et affiches. Veuillez patienter !",
            target: "",
            pose: "laptop",
          },
        ]);
        return;
      }

      const optionsContainer = document.querySelector("#positioning-options-container");
      if (!optionsContainer) {
        setActiveSubSteps([
          {
            title: "Analyse en cours...",
            text: "L'IA analyse votre brief pour générer des positionnements personnalisés. Un court instant !",
            target: "",
            pose: "thinking",
          },
        ]);
        return;
      }
    }

    setActiveSubSteps(baseSteps);
  }, [currentStep, isGenerating, isGuideEnabled]);

  // Adjust sub-step index bounds if step array length changes
  useEffect(() => {
    if (activeSubSteps.length > 0 && guideSubStepIndex >= activeSubSteps.length) {
      setGuideSubStepIndex(activeSubSteps.length - 1);
    }
  }, [activeSubSteps, guideSubStepIndex, setGuideSubStepIndex]);

  const activeStepObj = activeSubSteps[guideSubStepIndex] || null;

  // Track element rect coordinates with requestAnimationFrame loop
  useEffect(() => {
    if (!isGuideEnabled || isGuideMinimized || !activeStepObj || !activeStepObj.target) {
      setRect(null);
      return;
    }

    const updateRect = () => {
      const element = document.querySelector(activeStepObj.target);
      if (element) {
        const bounding = element.getBoundingClientRect();
        // Only update state if coordinates actually changed to avoid thrashing
        setRect((prev) => {
          if (
            prev &&
            prev.top === bounding.top &&
            prev.left === bounding.left &&
            prev.width === bounding.width &&
            prev.height === bounding.height
          ) {
            return prev;
          }
          return bounding;
        });

        // Determine if assistant should float on the left or right to avoid overlay overlap
        const elementCenterX = bounding.left + bounding.width / 2;
        const screenCenterX = window.innerWidth / 2;
        if (elementCenterX > screenCenterX) {
          setPositionSide("left");
        } else {
          setPositionSide("right");
        }
      } else {
        setRect(null);
      }
      requestRef.current = requestAnimationFrame(updateRect);
    };

    updateRect();

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isGuideEnabled, isGuideMinimized, activeStepObj]);

  // Keyboard accessibility
  useEffect(() => {
    if (!isGuideEnabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGuideMinimized(true);
      } else if (e.key === "ArrowRight" && !isGuideMinimized) {
        handleNext();
      } else if (e.key === "ArrowLeft" && !isGuideMinimized) {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGuideEnabled, isGuideMinimized, activeSubSteps, guideSubStepIndex]);

  const handleNext = () => {
    if (guideSubStepIndex < activeSubSteps.length - 1) {
      setGuideSubStepIndex(guideSubStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (guideSubStepIndex > 0) {
      setGuideSubStepIndex(guideSubStepIndex - 1);
    }
  };

  if (!isGuideEnabled) return null;

  // Render Minimized Launcher State
  if (isGuideMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setGuideMinimized(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Ouvrir le guide interactif"
          className="relative group p-1 flex items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_30px_rgb(249,115,22,0.4)] border border-brand-hover"
        >
          {/* Avatar head bubble representation */}
          <div
            style={{
              backgroundImage: "url('/avatar.png')",
              backgroundSize: "500% 200%",
              backgroundPosition: `${POSE_MAP.waving.x} ${POSE_MAP.waving.y}`,
              backgroundRepeat: "no-repeat",
              width: "48px",
              height: "48px",
            }}
            className="rounded-full"
          />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-hover text-[8px] font-bold justify-center items-center">?</span>
          </span>
          <div className="absolute right-14 top-1/2 -translate-y-1/2 bg-bg-surface border border-border-subtle rounded-lg py-1 px-3 text-xs font-medium text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Besoin d'aide ?
          </div>
        </motion.button>
      </div>
    );
  }

  const pose = activeStepObj?.pose || "standing";
  const isPointingLeft = rect && positionSide === "right";

  return (
    <>
      {/* ── Spotlight Overlay ── */}
      {rect && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed z-40 rounded-2xl pointer-events-none transition-all duration-300 ease-out"
            style={{
              top: rect.top - 8,
              left: rect.left - 8,
              width: rect.width + 16,
              height: rect.height + 16,
              boxShadow: "0 0 0 9999px rgba(10, 9, 7, 0.45), 0 0 20px 4px var(--brand)",
              border: "2.5px solid var(--brand)",
            }}
          />
          <motion.div
            key={guideSubStepIndex}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed z-40 w-4 h-4 bg-brand rounded-full pointer-events-none animate-ping"
            style={{
              top: rect.top + rect.height / 2 - 8,
              left: rect.left + rect.width / 2 - 8,
            }}
          />
          <motion.div
            key={`arrow-${guideSubStepIndex}`}
            style={{
              position: "fixed",
              zIndex: 45,
              pointerEvents: "none",
              top: rect.top > 200 ? rect.top - 44 : rect.top + rect.height + 12,
              left: rect.left + rect.width / 2 - 12,
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-brand filter drop-shadow-[0_2px_8px_rgba(249,115,22,0.5)]"
            >
              {rect.top > 200 ? (
                <path d="M12 4V20M12 20L6 14M12 20L18 14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M12 20V4M12 4L6 10M12 4L18 10" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </motion.div>
        </AnimatePresence>
      )}

      {/* ── Assistant Floating Box ── */}
      <div
        className={`fixed bottom-6 ${
          positionSide === "left" ? "left-6" : "right-6"
        } z-50 flex items-end gap-3 max-w-sm md:max-w-md pointer-events-auto`}
      >
        <div
          className={`flex items-end gap-3 ${
            positionSide === "right" ? "flex-row-reverse" : "flex-row"
          }`}
        >
          {/* Avatar sprite rendering */}
          <motion.div
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex-shrink-0"
          >
            <div
              style={{
                backgroundImage: "url('/avatar.png')",
                backgroundSize: "500% 200%",
                backgroundPosition: `${POSE_MAP[pose].x} ${POSE_MAP[pose].y}`,
                backgroundRepeat: "no-repeat",
                width: "100px",
                height: "100px",
                transform: isPointingLeft ? "scaleX(-1)" : "scaleX(1)",
              }}
              className="filter drop-shadow-lg transition-all duration-300"
            />
          </motion.div>

          {/* Speech bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            role="dialog"
            aria-label="Assistant interactif"
            className="flex flex-col bg-bg-surface/90 border border-border-subtle backdrop-blur-md p-4 rounded-3xl shadow-xl w-64 md:w-72 relative"
            style={{
              borderRadius:
                positionSide === "right" ? "24px 24px 4px 24px" : "24px 24px 24px 4px",
            }}
          >
            {/* Bubble Tail */}
            <div
              className="absolute bottom-0 w-3 h-3 bg-bg-surface border-b border-border-subtle"
              style={{
                [positionSide === "right" ? "right" : "left"]: "-6px",
                [positionSide === "right" ? "borderRight" : "borderLeft"]: "1px solid var(--border-subtle)",
                transform: "rotate(45deg)",
                transformOrigin: "bottom",
                bottom: "4px",
              }}
            />

            {/* Bubble Header */}
            <div className="flex justify-between items-center mb-1.5 border-b border-border-subtle/50 pb-1">
              <span className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-wide uppercase text-brand">
                <Sparkles size={12} />
                {activeStepObj?.title || "Assistant"}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setGuideMinimized(true)}
                  title="Minimiser le guide"
                  className="p-1 rounded-full text-text-tertiary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                >
                  <Minimize2 size={12} />
                </button>
                <button
                  onClick={() => setGuideEnabled(false)}
                  title="Fermer le guide"
                  className="p-1 rounded-full text-text-tertiary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            </div>

            {/* Bubble Body */}
            <div className="text-xs md:text-sm text-text-secondary leading-relaxed mb-3 min-h-[48px]">
              {activeStepObj?.text || "..."}
            </div>

            {/* Bubble Footer / Controls */}
            {activeSubSteps.length > 1 && (
              <div className="flex justify-between items-center pt-2 border-t border-border-subtle/30">
                <span className="text-[10px] font-mono text-text-tertiary">
                  {guideSubStepIndex + 1} / {activeSubSteps.length}
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={handlePrev}
                    disabled={guideSubStepIndex === 0}
                    className="p-1.5 rounded-full border border-border-subtle bg-bg-surface hover:bg-bg-elevated text-text-secondary disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={guideSubStepIndex === activeSubSteps.length - 1}
                    className="p-1.5 rounded-full border border-border-subtle bg-bg-surface hover:bg-bg-elevated text-text-secondary disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
