"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Loader2, Sparkles, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ALL_SECTORS = [
  { id: "cosmétique", icon: "🧴", label: "Cosmétique" },
  { id: "épicerie fine", icon: "🫙", label: "Épicerie Fine" },
  { id: "artisanat", icon: "🏺", label: "Artisanat" },
  { id: "mode", icon: "👗", label: "Mode" },
  { id: "agriculture", icon: "🌿", label: "Agriculture" },
  { id: "tourisme", icon: "🏄", label: "Tourisme" },
  { id: "boisson", icon: "🍯", label: "Boisson" },
  { id: "bien-être", icon: "✨", label: "Bien-être" },
  { id: "gastronomie", icon: "🍽️", label: "Gastronomie" },
  { id: "tech", icon: "💡", label: "Tech & Digital" },
];

function scoreSectors(text: string): Array<{ sector: typeof ALL_SECTORS[0]; score: number; reason: string }> {
  const t = text.toLowerCase();
  const rules = [
    { keywords: ["argan", "huile", "sérum", "crème", "soin", "cosmé", "parfum", "beauté", "peau", "cheveux", "baume", "rose", "kérat"], sectorId: "cosmétique", reason: "Soin ou beauté" },
    { keywords: ["safran", "miel", "amlou", "épice", "confiture", "huile olive", "noix", "fruit", "terroir", "artisan", "gourmet", "bio", "natur"], sectorId: "épicerie fine", reason: "Alimentaire premium" },
    { keywords: ["zellige", "poterie", "tapis", "bijou", "argent", "cuir", "babouche", "tissu", "broderie", "artisan", "céramique", "berbère"], sectorId: "artisanat", reason: "Artisanat traditionnel" },
    { keywords: ["vêtement", "robe", "caftan", "mode", "djellaba", "textile", "habit", "style", "look", "collection"], sectorId: "mode", reason: "Textile ou mode" },
    { keywords: ["farm", "ferme", "olivie", "arganier", "culture", "récolte", "plantation", "semence", "agricol", "cactus"], sectorId: "agriculture", reason: "Activité agricole" },
    { keywords: ["surf", "camp", "hôte", "riad", "lodge", "voyage", "excursion", "randonnée", "taghazout", "atlas", "sahara", "tourisme"], sectorId: "tourisme", reason: "Tourisme ou hébergement" },
    { keywords: ["eau", "café", "thé", "jus", "limonade", "boisson", "soda", "infusion", "tisane"], sectorId: "boisson", reason: "Boisson ou breuvage" },
    { keywords: ["yoga", "spa", "massage", "bien", "hammam", "détox", "méditation", "wellness", "retraite"], sectorId: "bien-être", reason: "Bien-être et relaxation" },
    { keywords: ["restaurant", "food", "cuisine", "chef", "plat", "gourmet", "gastrono", "traiteur"], sectorId: "gastronomie", reason: "Restauration" },
    { keywords: ["app", "digital", "tech", "startup", "saas", "platform", "ia", "ai", "logiciel", "site", "web"], sectorId: "tech", reason: "Produit ou service digital" },
  ];
  const scored = ALL_SECTORS.map((sector) => {
    const rule = rules.find((r) => r.sectorId === sector.id);
    if (!rule) return { sector, score: 0, reason: "" };
    const hits = rule.keywords.filter((kw) => t.includes(kw)).length;
    return { sector, score: hits, reason: hits > 0 ? rule.reason : "" };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

function SmokeBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <SmokeCanvas />
    </div>
  );
}

function SmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; angle: number; angleSpeed: number;
    }> = [];

    for (let i = 0; i < 18; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3,
        size: 200 + Math.random() * 350,
        opacity: 0.04 + Math.random() * 0.08,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: (Math.random() - 0.5) * 0.003,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      particles.forEach((p) => {
        p.x += p.vx + Math.sin(time + p.angle) * 0.5;
        p.y += p.vy + Math.cos(time * 0.7 + p.angle) * 0.4;
        p.angle += p.angleSpeed;

        if (p.x < -p.size) p.x = canvas.width + p.size;
        if (p.x > canvas.width + p.size) p.x = -p.size;
        if (p.y < -p.size) p.y = canvas.height + p.size;
        if (p.y > canvas.height + p.size) p.y = -p.size;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, `rgba(200, 200, 200, ${p.opacity})`);
        grad.addColorStop(0.4, `rgba(160, 160, 160, ${p.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(100, 100, 100, 0)`);

        ctx.scale(1, 0.45);
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 1 }}
    />
  );
}

export default function Step1Brief() {
  const {
    briefText,
    setBriefText,
    selectedSector,
    setSelectedSector,
    customSectorLabel,
    setCustomSectorLabel,
    selectedKeywords,
    toggleKeyword,
    nextStep,
    hasStarted,
    setHasStarted,
    isGuideEnabled,
    setGuideEnabled,
  } = useStudioStore();

  useEffect(() => {
    if (briefText || selectedSector) {
      setHasStarted(true);
    }
  }, [briefText, selectedSector, setHasStarted]);

  useEffect(() => {
    if (hasStarted) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 10) {
        setHasStarted(true);
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setHasStarted(true);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touchEndY = e.touches[0].clientY;
      const diffY = touchStartY - touchEndY;
      if (diffY > 20) {
        setHasStarted(true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [hasStarted, setHasStarted]);

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<ReturnType<typeof scoreSectors>>([]);
  const [showAllSectors, setShowAllSectors] = useState(false);
  const [justSelected, setJustSelected] = useState<string | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-expand textarea height
  const adjustHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [briefText]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (briefText.length < 8) {
      setSuggestions([]);
      setAiSuggestion(null);
      return;
    }
    debounceRef.current = setTimeout(() => {
      const results = scoreSectors(briefText);
      setSuggestions(results);
      setAiSuggestion(null);
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [briefText]);

  const handleSelectSector = (sectorId: string) => {
    setCustomSectorLabel(null);
    setSelectedSector(sectorId);
    setJustSelected(sectorId);
    setTimeout(() => setJustSelected(null), 800);
  };

  const handleAIClassification = async () => {
    if (!briefText || briefText.length < 15) {
      alert("Écrivez au moins 15 caractères pour que l'IA puisse analyser votre brief");
      return;
    }
    setIsClassifying(true);
    setAiSuggestion(null);
    try {
      const res = await fetch("/api/classify-sector", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: briefText })
      });
      if (!res.ok) throw new Error("Classification failed");
      const data = await res.json();
      if (data.sector) {
        const match = ALL_SECTORS.find(s =>
          s.label.toLowerCase().includes(data.sector.toLowerCase()) ||
          s.id.toLowerCase().includes(data.sector.toLowerCase())
        );
        if (match) {
          setCustomSectorLabel(null);
          handleSelectSector(match.id);
          setAiSuggestion(`✨ L'IA a analysé votre brief et recommande : ${match.label}`);
        } else {
          const customLabel = data.suggestedCategory || data.sector;
          const customId = `custom-${customLabel.toLowerCase().replace(/\s+/g, '-')}`;
          setSelectedSector(customId);
          setCustomSectorLabel(customLabel);
          setAiSuggestion(
            `✨ Secteur détecté : "${customLabel}"\n` +
            `Raison : ${data.reasoning}\n\n` +
            `✓ Sélectionné automatiquement.`
          );
        }
      }
    } catch (error) {
      console.error("Classification error:", error);
      setAiSuggestion("⚠ Erreur de connexion. Veuillez réessayer.");
    } finally {
      setIsClassifying(false);
    }
  };

  const handleNext = () => {
    if (!selectedSector) {
      alert("Veuillez sélectionner un secteur");
      return;
    }
    nextStep();
  };

  const startRecording = async () => {
    setAudioError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        await transcribeAudio(blob);
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      setAudioError("Microphone inaccessible. Vérifiez les permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsTranscribing(true);
    }
  };

  const transcribeAudio = async (blob: Blob) => {
    try {
      const formData = new FormData();
      formData.append("audio", blob, "audio.webm");
      const res = await fetch("/api/speech", { method: "POST", body: formData });
      const data = await res.json();
      if (data.text) setBriefText((briefText ? briefText + " " : "") + data.text);
      else setAudioError("Transcription échouée. Réessayez.");
    } catch {
      setAudioError("Erreur de connexion. Réessayez.");
    } finally {
      setIsTranscribing(false);
    }
  };

  const quickExamples = [
    "🫙 Huile d'argan bio Taroudant",
    "🏄 Surf Camp Taghazout",
    "🍯 Miel du Souss",
  ];
  const popularKeywords = ["argan", "huile", "bio", "safran", "miel", "argent", "tapis", "laine", "terroir"];
  const selectedSectorObj = ALL_SECTORS.find((s) => s.id === selectedSector);

  return (
    <>
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 -z-10 bg-[#0a0907]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <div className="w-full min-h-screen flex flex-col justify-between items-center bg-[#0a0907] text-white relative overflow-hidden z-10 font-sans">
            <SmokeBackground />

            {/* Navbar */}
            <nav className="w-full py-5 px-6 md:px-12 flex justify-between items-center bg-transparent backdrop-blur-md z-30 border-b border-white/5">
              <div className="flex items-center gap-2 cursor-pointer">
                <span className="text-xl text-[#e8510a]">✦</span>
                <span className="text-lg font-bold font-display tracking-tight text-white">Studio Créatif</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setGuideEnabled(!isGuideEnabled)}
                  className="px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-all border duration-300 flex items-center gap-1.5"
                  style={{
                    borderColor: isGuideEnabled ? "#e8510a" : "rgba(255,255,255,0.1)",
                    color: isGuideEnabled ? "#e8510a" : "rgba(255,255,255,0.8)",
                    background: isGuideEnabled ? "rgba(232,81,10,0.1)" : "transparent",
                  }}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isGuideEnabled ? "bg-[#e8510a] animate-pulse" : "bg-neutral-500"}`} />
                  {isGuideEnabled ? "Guide activé" : "Utiliser le Guide"}
                </button>
                <button
                  onClick={() => setHasStarted(true)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all border border-[#e8510a]/50 text-white bg-transparent hover:bg-[#e8510a]/10 hover:border-[#e8510a] hover:shadow-[0_0_20px_rgba(232,81,10,0.35)] duration-300"
                >
                  Lancer le Kit
                </button>
              </div>
            </nav>

            {/* Landing Hero */}
            <div className="flex-1 flex flex-col justify-center items-center px-4 max-w-4xl w-full mx-auto z-10 py-16">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="mb-8"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/95 border border-white/10 text-white shadow-lg backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e8510a] animate-pulse" />
                  <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-neutral-300 uppercase">
                    Crafting Unique Brand Identities
                  </span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-[1.15] text-white font-display max-w-2xl text-center text-glow"
              >
                Branding that you need Indeed
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-xs md:text-sm font-normal max-w-xl mb-12 text-neutral-400 font-sans leading-relaxed text-center"
              >
                Elevate your brand with custom identity and package design. Showcase your story through bold visuals and strategic design solutions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex justify-center"
              >
                <motion.button
                  id="start-wizard-btn"
                  onClick={() => setHasStarted(true)}
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(232, 81, 10, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-full text-base font-bold text-white bg-[#e8510a] hover:bg-[#e8510a]/90 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
                  style={{ fontFamily: "var(--font-ui)" }}
                >
                  Get Started Now
                </motion.button>
              </motion.div>
            </div>

            {/* Scroll Down */}
            <div
              onClick={() => setHasStarted(true)}
              className="w-full pb-8 flex flex-col items-center gap-2 z-20 cursor-pointer group"
            >
              <span className="text-[9px] font-mono tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase transition-colors select-none">Scroll down</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-5 h-8 rounded-full border-2 border-neutral-700 group-hover:border-neutral-500 flex justify-center p-1 transition-colors"
              >
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="w-1.5 h-1.5 rounded-full bg-[#e8510a]"
                />
              </motion.div>
              <span className="text-[9px] font-mono tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase transition-colors select-none">to start generator</span>
            </div>
          </div>
        ) : (
          <div className="relative w-full min-h-[calc(100vh-140px)] flex flex-col justify-center items-center py-6">
            
            {/* Soft Ambient Copper/Orange Radial Glow behind the hero column */}
            <div className="absolute top-1/4 left-0 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.06)_0%,transparent_70%)] blur-[80px] pointer-events-none z-0" />
            
            <div className="w-full max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
              
              {/* LEFT COLUMN: HERO INFORMATION */}
              <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-24 select-none">
                
                {/* Premium Label Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                  className="mb-6 self-start"
                >
                  <span className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/60 border border-brand/20 text-brand shadow-[0_0_15px_rgba(249,115,22,0.08)] overflow-hidden group">
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-brand/10 to-transparent -translate-x-full animate-shimmer" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                    <span className="text-[9px] font-mono tracking-[0.22em] font-bold uppercase text-neutral-200">
                      STUDIO CRÉATIF — SOUSS MASSA
                    </span>
                  </span>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 font-display text-text-primary leading-[1.1] text-glow"
                >
                  Décrivez votre produit.
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  className="text-sm md:text-base text-text-secondary leading-relaxed font-sans max-w-sm"
                >
                  L’IA crée votre marque complète en 3 minutes.
                </motion.p>
              </div>

              {/* RIGHT COLUMN: INTERACTIVE CORE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                className="lg:col-span-7 flex flex-col gap-10 w-full"
              >
                
                {/* 1. INPUT AREA */}
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold font-sans uppercase tracking-[0.2em] text-text-tertiary">
                    Votre Brief
                  </label>
                  
                  {/* Glassmorphic Textarea Container */}
                  <div className="relative rounded-2xl border border-neutral-800 bg-[#141210]/40 backdrop-blur-md p-5 transition-all duration-300 focus-within:border-brand/40 focus-within:shadow-[0_0_20px_rgba(249,115,22,0.12)] hover:border-neutral-700">
                    <textarea
                      ref={textareaRef}
                      id="brief-textarea"
                      value={briefText}
                      onChange={(e) => setBriefText(e.target.value)}
                      placeholder="Ex: Je souhaite lancer une marque d'huile d'argan bio premium, pressée à froid à Taroudant..."
                      className="w-full bg-transparent text-text-primary placeholder:text-text-tertiary/50 outline-none resize-none font-sans text-base leading-relaxed caret-brand"
                      style={{ minHeight: "90px" }}
                    />
                    
                    {/* Microphone button inside glass area */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-3">
                      <motion.button
                        type="button"
                        onClick={isRecording ? stopRecording : startRecording}
                        disabled={isTranscribing}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 border ${
                          isRecording
                            ? "bg-red-500 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                            : "bg-neutral-900/80 border-neutral-800 text-text-secondary hover:text-text-primary hover:border-neutral-700"
                        }`}
                        title={isRecording ? "Arrêter l'enregistrement" : "Dicter votre brief"}
                      >
                        {isTranscribing ? (
                          <Loader2 size={16} className="animate-spin text-brand" />
                        ) : isRecording ? (
                          <MicOff size={16} />
                        ) : (
                          <Mic size={16} className="transition-all group-hover:text-brand" />
                        )}
                      </motion.button>
                    </div>
                  </div>

                  {/* Audio Status messages */}
                  <AnimatePresence>
                    {isRecording && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-red-500 flex items-center gap-1.5 font-medium px-1"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        Enregistrement en cours... Cliquez à nouveau pour arrêter
                      </motion.p>
                    )}
                    {isTranscribing && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-text-tertiary flex items-center gap-1.5 px-1"
                      >
                        <Loader2 size={12} className="animate-spin text-brand" />
                        Transcription en cours...
                      </motion.p>
                    )}
                    {audioError && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-red-500 px-1"
                      >
                        ⚠ {audioError}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Character Counter + Quick Examples */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-2 px-1">
                    <div id="quick-examples-container" className="flex gap-2 flex-wrap">
                      {quickExamples.map((ex) => (
                        <motion.button
                          key={ex}
                          onClick={() => setBriefText(ex.replace(/^[^\s]+ /, ""))}
                          whileHover={{ y: -2, boxShadow: "0 4px 10px rgba(0,0,0,0.15)", borderColor: "rgba(255,255,255,0.12)" }}
                          whileTap={{ scale: 0.96 }}
                          className="text-xs px-3 py-1.5 rounded-lg border border-neutral-800 bg-[#141210]/60 text-text-secondary hover:text-text-primary transition-all duration-200"
                        >
                          {ex}
                        </motion.button>
                      ))}
                    </div>
                    
                    <span className="text-[10px] font-mono text-text-tertiary self-end sm:self-center bg-neutral-900/60 px-2.5 py-1 rounded-md border border-neutral-800">
                      {briefText.length} car.
                    </span>
                  </div>
                </div>

                {/* 2. SECTOR SELECTION */}
                <div id="sector-section-container" className="flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                    <label className="text-[10px] font-bold font-sans uppercase tracking-[0.2em] text-text-tertiary">
                      Secteur d'activité
                    </label>
                    
                    {/* Selected Sector Indicator */}
                    {(selectedSectorObj || customSectorLabel) && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[10px] px-2.5 py-1 rounded-md font-mono tracking-wider font-semibold border"
                        style={{
                          background: "var(--brand-subtle)",
                          color: "var(--brand)",
                          borderColor: "var(--brand)",
                        }}
                      >
                        {selectedSectorObj ? (
                          <>{selectedSectorObj.icon} {selectedSectorObj.label.toUpperCase()}</>
                        ) : (
                          <>🧠 {customSectorLabel?.toUpperCase()}</>
                        )}
                      </motion.span>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    
                    {/* SUGGESTED SECTORS (when briefText matches keywords) */}
                    {suggestions.length > 0 && !showAllSectors ? (
                      <motion.div
                        key="suggestions"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-col gap-3"
                      >
                        <div className="flex items-center gap-1.5 text-xs text-brand font-medium">
                          <motion.div
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                          >
                            <Sparkles size={13} />
                          </motion.div>
                          <span>Secteurs recommandés d'après votre brief</span>
                        </div>

                        {/* Suggestion cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {suggestions.map((s, i) => {
                            const isSelected = selectedSector === s.sector.id && !customSectorLabel;
                            const isJust = justSelected === s.sector.id;
                            
                            return (
                              <motion.button
                                key={s.sector.id}
                                onClick={() => handleSelectSector(s.sector.id)}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05, duration: 0.35 }}
                                whileHover={{ y: -3, borderColor: isSelected ? "var(--brand)" : "rgba(255,255,255,0.15)" }}
                                whileTap={{ scale: 0.98 }}
                                className={`relative text-left p-4 rounded-xl border transition-all duration-300 overflow-hidden ${
                                  isSelected
                                    ? "bg-brand/5 border-brand shadow-[0_0_15px_rgba(249,115,22,0.15)] text-text-primary"
                                    : "bg-[#141210]/40 border-neutral-800 text-text-secondary hover:text-text-primary"
                                }`}
                              >
                                <AnimatePresence>
                                  {isSelected && (
                                    <motion.div
                                      initial={{ scale: 0, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      exit={{ scale: 0, opacity: 0 }}
                                      className="absolute top-3 right-3 w-4.5 h-4.5 rounded-full flex items-center justify-center"
                                      style={{ background: "var(--brand)" }}
                                    >
                                      <Check size={10} className="text-white stroke-[3]" />
                                    </motion.div>
                                  )}
                                </AnimatePresence>

                                <div className="flex items-start gap-3">
                                  <span className="text-2xl mt-0.5">{s.sector.icon}</span>
                                  <div>
                                    <p className="text-sm font-semibold">
                                      {s.sector.label}
                                    </p>
                                    <p className="text-[11px] text-text-tertiary mt-0.5 font-medium leading-tight">
                                      {s.reason}
                                    </p>
                                  </div>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => setShowAllSectors(true)}
                          className="self-start text-[11px] font-bold uppercase tracking-wider text-text-tertiary hover:text-brand transition-colors mt-1"
                        >
                          Voir tous les secteurs →
                        </button>
                      </motion.div>
                    ) : (
                      // ALL SECTORS GRID
                      <motion.div
                        key="all"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col gap-3"
                      >
                        {briefText.length < 8 && (
                          <p className="text-xs text-text-tertiary flex items-center gap-1.5">
                            <Sparkles size={11} className="text-brand" />
                            Décrivez votre produit pour obtenir des recommandations de secteur instantanées.
                          </p>
                        )}
                        
                        {showAllSectors && (
                          <button
                            onClick={() => setShowAllSectors(false)}
                            className="self-start text-[11px] font-bold uppercase tracking-wider text-brand mb-1"
                          >
                            ← Recommandations
                          </button>
                        )}

                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                          {ALL_SECTORS.map((sec) => {
                            const isSelected = selectedSector === sec.id && !customSectorLabel;
                            
                            return (
                              <motion.button
                                key={sec.id}
                                onClick={() => handleSelectSector(sec.id)}
                                whileHover={{ y: -3, borderColor: isSelected ? "var(--brand)" : "rgba(255,255,255,0.15)" }}
                                whileTap={{ scale: 0.97 }}
                                className={`relative flex flex-col items-center justify-center p-5 rounded-xl border text-center transition-all duration-300 ${
                                  isSelected
                                    ? "bg-brand/5 border-brand shadow-[0_0_15px_rgba(249,115,22,0.15)] text-text-primary"
                                    : "bg-[#141210]/40 border-neutral-800 text-text-secondary hover:text-text-primary hover:border-neutral-700"
                                }`}
                              >
                                <AnimatePresence>
                                  {isSelected && (
                                    <motion.div
                                      initial={{ scale: 0, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      exit={{ scale: 0, opacity: 0 }}
                                      className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-brand flex items-center justify-center"
                                    >
                                      <Check size={10} className="text-white stroke-[3]" />
                                    </motion.div>
                                  )}
                                </AnimatePresence>

                                <span className="text-2xl mb-2.5">{sec.icon}</span>
                                <span className="text-[11px] font-bold font-sans uppercase tracking-wider">{sec.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* AI POWERED CLASSIFICATION BUTTON */}
                  {briefText.length >= 15 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1"
                    >
                      <button
                        onClick={handleAIClassification}
                        disabled={isClassifying}
                        className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border"
                        style={{
                          background: isClassifying ? "transparent" : "linear-gradient(135deg, var(--brand) 0%, #C1440E 100%)",
                          color: "#fff",
                          borderColor: isClassifying ? "var(--border-default)" : "var(--brand)",
                          cursor: isClassifying ? "not-allowed" : "pointer",
                          boxShadow: isClassifying ? "none" : "0 4px 15px rgba(249, 115, 22, 0.15)",
                        }}
                        onMouseEnter={(e) => {
                          if (!isClassifying) {
                            e.currentTarget.style.transform = "translateY(-1px)";
                            e.currentTarget.style.boxShadow = "0 6px 20px rgba(249, 115, 22, 0.25)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isClassifying) {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "0 4px 15px rgba(249, 115, 22, 0.15)";
                          }
                        }}
                      >
                        {isClassifying ? (
                          <>
                            <Loader2 size={14} className="animate-spin text-white" />
                            L'IA analyse le brief...
                          </>
                        ) : (
                          <>
                            <Sparkles size={14} />
                            {suggestions.length > 0
                              ? "L'IA analyse le brief en profondeur"
                              : "Laissez l'IA classifier le secteur"}
                          </>
                        )}
                      </button>

                      {/* AI Result notification panel */}
                      {aiSuggestion && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-3 text-xs p-4 rounded-xl border whitespace-pre-line leading-relaxed font-sans"
                          style={{
                            background: "rgba(249, 115, 22, 0.04)",
                            color: "var(--text-secondary)",
                            borderColor: "rgba(249, 115, 22, 0.25)",
                          }}
                        >
                          {aiSuggestion}
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* 3. KEYWORDS SUGGESTED */}
                <div id="keywords-container" className="flex flex-col gap-3">
                  <label className="text-[10px] font-bold font-sans uppercase tracking-[0.2em] text-text-tertiary">
                    Mots-clés suggérés
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {popularKeywords.map((kw) => {
                      const isSelected = selectedKeywords.includes(kw);
                      
                      return (
                        <motion.button
                          key={kw}
                          onClick={() => toggleKeyword(kw)}
                          whileHover={{ y: -2, borderColor: isSelected ? "var(--brand)" : "rgba(255,255,255,0.12)" }}
                          whileTap={{ scale: 0.96 }}
                          className={`px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-300 ${
                            isSelected
                              ? "bg-brand/10 border-brand text-brand font-semibold shadow-[0_0_10px_rgba(249,115,22,0.1)]"
                              : "bg-[#141210]/60 border-neutral-800 text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          #{kw}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. CTA GENERATION BUTTON */}
                <div className="flex justify-end pt-4">
                  <motion.button
                    id="generate-brand-btn"
                    onClick={handleNext}
                    disabled={!selectedSector}
                    whileHover={selectedSector ? { y: -2, boxShadow: "0 0 25px rgba(249, 115, 22, 0.35)" } : {}}
                    whileTap={selectedSector ? { scale: 0.97 } : {}}
                    className={`relative px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 overflow-hidden ${
                      selectedSector
                        ? "bg-gradient-to-r from-brand to-[#C1440E] text-white"
                        : "bg-neutral-800/40 border border-neutral-700 text-neutral-500 cursor-not-allowed"
                    }`}
                  >
                    {/* Shimmer sweeping shine effect when active */}
                    {selectedSector && (
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-shimmer animate-none" />
                    )}
                    <span>Générer ma marque</span>
                    <ArrowRight size={14} className={selectedSector ? "translate-x-0 group-hover:translate-x-1 transition-transform" : ""} />
                  </motion.button>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}