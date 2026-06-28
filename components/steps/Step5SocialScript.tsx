




"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Volume2, VolumeX, Square } from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function paletteGradient(hex1: string, hex2: string, angle = 135) {
  return `linear-gradient(${angle}deg, ${hex1}dd 0%, ${hex2}aa 100%)`;
}

function buildSceneGradients(palette: Array<{ hex: string; role?: string }>) {
  const colors = palette.map((c) => c.hex);
  const c = (i: number) => colors[i] ?? "#333";
  return [
    paletteGradient(c(0), c(2), 135),
    paletteGradient(c(1), c(0), 160),
    paletteGradient(c(2), c(3), 120),
    paletteGradient(c(3), c(1), 145),
  ];
}

function computeViralScore(hashtags: string[], gestures: string[], voiceover: string): number {
  let score = 60;
  score += Math.min(hashtags.length * 3, 20);
  score += Math.min(gestures.length * 3, 9);
  if (voiceover.length > 40) score += 5;
  const darijaWords = ["wach", "zwin", "dyal", "bghit", "kayen", "zwina", "mazel", "safi", "hna", "mzian"];
  if (darijaWords.some(w => voiceover.toLowerCase().includes(w))) score += 6;
  return Math.min(score, 97);
}

// ─── Voiceover Audio Button ───────────────────────────────────────────────────
function VoiceoverButton({ text, accentColor, lang = "fr" }: { text: string; accentColor: string; lang?: "fr" | "darija" }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setIsSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = () => {
    if (!isSupported) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;

    const voices = window.speechSynthesis.getVoices();
    const isDarija = lang === "darija";
    let selectedVoice = null;

    if (isDarija) {
      selectedVoice = voices.find(
        (v) => v.lang.startsWith("ar")
      ) || voices.find(
        (v) => v.lang.startsWith("fr")
      );
      utterance.lang = "ar-MA";
    } else {
      selectedVoice = voices.find(
        (v) => v.lang.startsWith("fr") && !v.name.toLowerCase().includes("enhanced")
      ) || voices.find((v) => v.lang.startsWith("fr"));
      utterance.lang = "fr-FR";
    }

    if (selectedVoice) utterance.voice = selectedVoice;

    utterance.rate = isDarija ? 0.95 : 0.88;   // slightly slow = more dramatic
    utterance.pitch = 0.95;  // slightly deep = more authoritative
    utterance.volume = 1;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  if (!isSupported) return null;

  return (
    <motion.button
      onClick={handleSpeak}
      className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all"
      style={{
        background: isSpeaking ? accentColor : "var(--bg-surface)",
        color: isSpeaking ? "#fff" : "var(--text-secondary)",
        border: `1px solid ${isSpeaking ? accentColor : "var(--border-default)"}`,
        boxShadow: isSpeaking ? `0 0 20px ${accentColor}40` : "none",
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      title={isSpeaking ? "Arrêter la lecture" : "Écouter la voix off"}
    >
      {isSpeaking ? (
        <>
          <Square size={11} fill="currentColor" />
          <span>Arrêter</span>
          {/* Animated bars while speaking */}
          <div className="flex items-end gap-[2px] h-3">
            {[0, 1, 2, 3].map((i) => (
              <motion.div key={i} className="w-[2px] rounded-full bg-white"
                animate={{ height: ["3px", `${6 + i * 2}px`, "3px"] }}
                transition={{ duration: 0.4 + i * 0.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }} />
            ))}
          </div>
        </>
      ) : (
        <>
          <Volume2 size={11} />
          <span>Écouter la voix off</span>
        </>
      )}
    </motion.button>
  );
}

// ─── Waveform ────────────────────────────────────────────────────────────────
function Waveform({ isPlaying, color }: { isPlaying: boolean; color: string }) {
  const heights = useRef(Array.from({ length: 14 }, () => 4 + Math.random() * 16));
  return (
    <div className="flex items-end gap-[2px] h-6">
      {heights.current.map((h, i) => (
        <motion.div key={i} className="w-[2px] rounded-full" style={{ background: color }}
          animate={isPlaying ? { height: [`4px`, `${h}px`, `4px`], opacity: [0.4, 1, 0.4] } : { height: "4px", opacity: 0.3 }}
          transition={{ duration: 0.6 + (i % 5) * 0.1, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

// ─── Circular Progress ────────────────────────────────────────────────────────
function CircularProgress({ value, color }: { value: number; color: string }) {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
      <svg width="96" height="96" className="absolute -rotate-90">
        <circle cx="48" cy="48" r={r} fill="none" stroke="var(--border-default)" strokeWidth="6" />
        <motion.circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="6"
          strokeLinecap="round" strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: "easeOut", delay: 0.4 }} />
      </svg>
      <motion.span className="text-2xl font-bold" style={{ color }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        {value}%
      </motion.span>
    </div>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────
function PhoneMockup({
  scenes,
  activeScene,
  brandName,
  accentColor,
  isPlaying,
  imageUrl,
  isLoaded,
  isGenerating
}: {
  scenes: { gradient: string; voiceover: string; label: string; timeRange: string; gesture: string }[];
  activeScene: number;
  brandName: string;
  accentColor: string;
  isPlaying: boolean;
  imageUrl: string | null;
  isLoaded: boolean;
  isGenerating: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [6, -6]), { stiffness: 180, damping: 28 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-6, 6]), { stiffness: 180, damping: 28 });
  const scene = scenes[activeScene];

  return (
    <motion.div ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ perspective: 1000, rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative select-none"
    >
      <div className="absolute inset-0 rounded-[48px] blur-[50px] opacity-20 pointer-events-none"
        style={{ background: scene.gradient, transform: "scale(0.85)" }} />
      <div className="relative w-[16.875rem] rounded-[48px] overflow-hidden"
        style={{ height: "33.75rem", background: "linear-gradient(160deg, #232323 0%, #0e0e0e 100%)", boxShadow: "0 0 0 1.5px #3a3a3a, 0 40px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08)" }}>
        <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-30">
          <div className="w-[88px] h-[28px] bg-black rounded-full flex items-center justify-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#111]" />
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeScene} className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5 }}>
            <div className="absolute inset-0" style={{ background: scene.gradient }} />

            {/* Shimmer overlay while generating/loading */}
            {isGenerating && (
              <div
                className="absolute inset-0 animate-shimmer"
                style={{
                  background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%)",
                  backgroundSize: "200% 100%"
                }}
              />
            )}

            {/* Smooth crossfade to the ready image */}
            <AnimatePresence mode="wait">
              {imageUrl && isLoaded && (
                <motion.img
                  key={imageUrl}
                  src={imageUrl}
                  alt={scene.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              )}
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
            <div className="absolute top-12 left-4 flex items-center gap-1.5 z-10">
              <motion.div className="w-2 h-2 rounded-full bg-red-500" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
              <span className="text-red-400 text-[9px] font-bold tracking-widest">REC</span>
            </div>
            <div className="absolute top-12 right-4 z-10">
              <span className="text-white/50 text-[9px] font-mono">{scene.timeRange}</span>
            </div>
            <div className="absolute top-10 left-12 right-12 h-[2px] bg-white/10 rounded z-10">
              <motion.div className="h-full rounded" style={{ background: accentColor }}
                initial={{ width: "0%" }} animate={{ width: `${((activeScene + 1) / scenes.length) * 100}%` }} transition={{ duration: 0.5 }} />
            </div>
            <div className="absolute right-3 bottom-28 flex flex-col items-center gap-4 z-10">
              {[["❤️", "48.2K"], ["💬", "1.2K"], ["↗️", "832"]].map(([emoji, count]) => (
                <div key={emoji} className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-base border border-white/15">{emoji}</div>
                  <span className="text-white/60 text-[8px]">{count}</span>
                </div>
              ))}
              <motion.div className="w-9 h-9 rounded-full flex items-center justify-center text-sm border-2"
                style={{ background: `conic-gradient(from 0deg, ${accentColor}cc, #000, ${accentColor}cc)`, borderColor: accentColor + "60" }}
                animate={{ rotate: isPlaying ? 360 : 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>♪</motion.div>
            </div>
            <div className="absolute bottom-5 left-4 right-14 z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: accentColor, borderColor: accentColor }}>
                  {brandName.charAt(0).toUpperCase()}
                </div>
                <span className="text-white text-[11px] font-semibold">@{brandName.toLowerCase().replace(/\s+/g, "")}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p key={activeScene + "-vo"} className="text-white text-sm font-bold leading-snug mb-1"
                  style={{ fontFamily: "serif", textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
                  {scene.voiceover.length > 60 ? scene.voiceover.slice(0, 60) + "..." : scene.voiceover}
                </motion.p>
              </AnimatePresence>
              <p className="text-white/35 text-[8px] font-mono uppercase tracking-wide">
                {scene.label} · {scene.gesture.slice(0, 30)}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Panel Card ───────────────────────────────────────────────────────────────
function PanelCard({ children, delay = 0, accent = "var(--brand)", className = "", id }: {
  children: React.ReactNode; delay?: number; accent?: string; className?: string; id?: string;
}) {
  return (
    <motion.div id={id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl p-4 relative overflow-hidden ${className}`}
      style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
      <div className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${accent}50 50%, transparent 100%)` }} />
      {children}
    </motion.div>
  );
}

function PanelLabel({ icon, label, color = "var(--brand)" }: { icon: string; label: string; color?: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-xs">{icon}</span>
      <span className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase" style={{ color }}>{label}</span>
    </div>
  );
}

export default function Step5SocialScript() {
  const { generatedBrand, nextStep, prevStep } = useStudioStore();
  const [activeScene, setActiveScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [showFullScript, setShowFullScript] = useState(false);
  const [showFullNotes, setShowFullNotes] = useState(false);
  const [showAllHashtags, setShowAllHashtags] = useState(false);

  const [imageUrls, setImageUrls] = useState<(string | null)[]>(Array(4).fill(null));
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadedImages, setLoadedImages] = useState<boolean[]>(Array(4).fill(false));
  const [generationProgress, setGenerationProgress] = useState(0);

  if (!generatedBrand) return null;

  const { socialScript, brandDNA, moodWords = [] } = generatedBrand;
  const brandName = (generatedBrand as any).brandName || generatedBrand.id || "Brand";
  const positioning = (generatedBrand as any).positioning || "premium";

  const accentColor = brandDNA.palette[0]?.hex || "var(--brand)";
  const accentColor2 = brandDNA.palette[2]?.hex || "var(--brand)";

  const [voiceoverLang, setVoiceoverLang] = useState<"fr" | "darija">("fr");
  const rawVo = socialScript.voiceover;
  const voiceoverFr = typeof rawVo === "string" ? rawVo : (rawVo?.fr || "");
  const voiceoverDarija = typeof rawVo === "string" ? rawVo : (rawVo?.darija || "");
  const activeVoiceoverText = voiceoverLang === "fr" ? voiceoverFr : voiceoverDarija;

  const sceneGradients = buildSceneGradients(brandDNA.palette);

  const scenes = [
    { label: "OUVERTURE", timeRange: "00:00 → 00:08", gradient: sceneGradients[0], voiceover: socialScript.opening || "", gesture: socialScript.gestures[0] || "" },
    { label: "GESTE", timeRange: "00:08 → 00:16", gradient: sceneGradients[1], voiceover: socialScript.gestures[0] || "", gesture: socialScript.gestures[1] || "" },
    { label: "VOIX OFF", timeRange: "00:16 → 00:24", gradient: sceneGradients[2], voiceover: activeVoiceoverText || "", gesture: socialScript.gestures[2] || "" },
    { label: "IDENTITÉ", timeRange: "00:24 → 00:30", gradient: sceneGradients[3], voiceover: activeVoiceoverText.length > 50 ? activeVoiceoverText.slice(-50) : activeVoiceoverText, gesture: socialScript.gestures[2] || "" },
  ];

  useEffect(() => {
    if (!generatedBrand) return;

    let active = true;

    const prefetchImages = async () => {
      setIsGenerating(true);
      setGenerationProgress(0);

      for (let i = 0; i < scenes.length; i++) {
        if (!active) break;

        try {
          const res = await fetch("/api/step5-images", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              brand: {
                brandName,
                brandTone: brandDNA.tone,
                positioning,
                audienceEmotion: moodWords.join(", "),
                colorPalette: brandDNA.palette.map((c: any) => c.hex)
              },
              scene: {
                label: scenes[i].label,
                gesture: scenes[i].gesture,
                voiceover: scenes[i].voiceover
              },
              sceneIndex: i
            })
          });

          if (!res.ok) {
            throw new Error(`HTTP status ${res.status}`);
          }

          const data = await res.json();
          if (!active) break;

          if (data && data.url) {
            const url = data.url;

            // Set URL in state immediately
            setImageUrls(prev => {
              const next = [...prev];
              next[i] = url;
              return next;
            });

            // Preload the image in the background
            const img = new Image();
            img.src = url;
            img.onload = () => {
              if (active) {
                setLoadedImages(prev => {
                  const next = [...prev];
                  next[i] = true;
                  return next;
                });
                setGenerationProgress(i + 1);
              }
            };
            img.onerror = () => {
              console.error(`Failed to load image for scene ${i}`);
            };
          }
        } catch (err) {
          console.error(`Failed to prefetch image for scene ${i}:`, err);
        }
      }

      if (active) {
        setIsGenerating(false);
      }
    };

    prefetchImages();

    return () => {
      active = false;
    };
  }, [generatedBrand, voiceoverLang]);

  const viralScore = computeViralScore(socialScript.hashtags, socialScript.gestures, activeVoiceoverText);

  const soundtrack = socialScript.soundtrack || {
    trackName: "Original Score",
    description: "Atmospheric texture",
    tempo: "60 BPM",
    texture: "Organic",
    instruments: []
  };

  const hasSoundtrack = !!soundtrack.trackName && soundtrack.trackName !== "Original Score";
  const soundtrackName = hasSoundtrack ? soundtrack.trackName : `${brandName} — Score Original`;
  const soundtrackTempo = hasSoundtrack ? soundtrack.tempo : (positioning === "premium" ? "64 BPM · Lent" : "90 BPM · Dynamique");

  const directorNotes = [
    `Ouvrez avec : ${socialScript.opening ? socialScript.opening.slice(0, 80) : ""}`,
    socialScript.gestures && socialScript.gestures[0] ? `Plan rapproché sur : ${socialScript.gestures[0]}` : null,
    socialScript.gestures && socialScript.gestures[1] ? `Enchaînez avec : ${socialScript.gestures[1]}` : null,
    `Voix off : silence d'abord, puis « ${activeVoiceoverText ? activeVoiceoverText.slice(0, 50) : ""}... »`,
  ].filter(Boolean) as string[];

  const fullVoiceoverText = [
    socialScript.opening,
    ...(socialScript.gestures || []),
    activeVoiceoverText,
  ].filter(Boolean).join(". ");

  useEffect(() => {
    if (!isPlaying) { if (intervalRef.current) clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setActiveScene((current) => {
        const next = (current + 1) % scenes.length;
        return loadedImages[next] ? next : current;
      });
    }, 3500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, loadedImages, scenes.length]);

  const copyTag = (tag: string) => {
    navigator.clipboard.writeText(tag);
    setCopiedTag(tag);
    setTimeout(() => setCopiedTag(null), 1500);
  };

  return (
    <div className="w-full min-h-screen flex flex-col px-4 md:px-8 py-8" style={{ background: "var(--bg-base)" }}>
      {/* Shimmer animation keyframes style block */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite linear;
        }
      `}} />

      {/* Header */}
      <motion.div className="mb-10" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
        <span className="text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-5"
          style={{ border: "1px solid var(--border-default)", color: "var(--text-tertiary)" }}>
          Étape 05 — Production Board
        </span>
        <h2 className="text-4xl md:text-5xl font-bold italic leading-tight"
          style={{ fontFamily: "var(--font-display, serif)", color: "var(--text-primary)" }}>
          {brandName}{" "}<span style={{ color: accentColor }}>cinématique.</span>
        </h2>
        <p className="text-sm mt-2 font-mono" style={{ color: "var(--text-tertiary)" }}>
          {brandDNA.tone} · {positioning}
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* Phone */}
        <div id="phone-mockup-container" className="flex flex-col items-center gap-5 flex-shrink-0 mx-auto lg:mx-0">
          <PhoneMockup
            scenes={scenes}
            activeScene={activeScene}
            brandName={brandName}
            accentColor={accentColor}
            isPlaying={isPlaying}
            imageUrl={imageUrls[activeScene]}
            isLoaded={loadedImages[activeScene]}
            isGenerating={isGenerating && !loadedImages[activeScene]}
          />
          <div className="text-[11px] font-mono mt-1 text-center" style={{ color: generationProgress < 4 ? "var(--text-tertiary)" : "#22C55E" }}>
            {generationProgress < 4 ? (
              <span>🎬 Création de la scène {Math.min(generationProgress + 1, 4)} sur 4…</span>
            ) : (
              <span>✓ 4 scènes de cinéma prêtes</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {scenes.map((s, idx) => (
              <button key={idx} onClick={() => { setActiveScene(idx); setIsPlaying(false); }}
                className="flex flex-col items-center gap-1.5 group">
                <motion.div className="rounded-full"
                  style={{ width: idx === activeScene ? "28px" : "6px", height: "4px", background: idx === activeScene ? accentColor : "var(--border-default)", transition: "all 0.3s" }} />
                <span className="text-[8px] font-mono transition-colors"
                  style={{ color: idx === activeScene ? "var(--text-secondary)" : "var(--text-tertiary)" }}>
                  {s.label}
                </span>
              </button>
            ))}
          </div>
          <button onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest transition-colors"
            style={{ color: isPlaying ? accentColor : "var(--text-tertiary)" }}>
            <span>{isPlaying ? "⏸" : "▶"}</span>
            {isPlaying ? "Pause" : "Lancer"}
          </button>
        </div>

        {/* Panels */}
        <div className="flex-1 flex flex-col gap-5 w-full min-w-0">

          {/* Current scene */}
          <PanelCard accent={accentColor}>
            <PanelLabel icon="🎬" label="Scène Active" color={accentColor} />
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-lg text-xs font-bold"
                style={{ background: accentColor + "22", color: accentColor, border: `1px solid ${accentColor}40` }}>
                {scenes[activeScene].label}
              </span>
              <span className="text-[10px] font-mono" style={{ color: "var(--text-tertiary)" }}>
                {scenes[activeScene].timeRange}
              </span>
              <div className="flex gap-1 ml-auto">
                {scenes.map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full"
                    style={{ background: i === activeScene ? accentColor : "var(--border-default)" }} />
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={activeScene} className="text-sm mt-3 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                {scenes[activeScene].gesture}
              </motion.p>
            </AnimatePresence>
          </PanelCard>

          {/* Audience emotion */}
          {moodWords.length > 0 && (
            <PanelCard delay={0.12} accent={accentColor}>
              <PanelLabel icon="✦" label="Audience Emotion" color={accentColor} />
              <div className="flex flex-wrap gap-2">
                {moodWords.map((word, i) => (
                  <motion.span key={i} className="px-3 py-1.5 rounded-full text-[11px] font-medium"
                    style={{ background: i % 2 === 0 ? accentColor + "18" : accentColor2 + "18", color: i % 2 === 0 ? accentColor : accentColor2, border: `1px solid ${i % 2 === 0 ? accentColor : accentColor2}35` }}
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 200 }}>
                    {word}
                  </motion.span>
                ))}
              </div>
            </PanelCard>
          )}

          {/* ── VOICEOVER PANEL WITH AUDIO BUTTON ── */}
          <PanelCard id="voiceover-container" delay={0.14} accent={accentColor}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs">🎙️</span>
                <span className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase" style={{ color: accentColor }}>Voix Off — Script</span>
              </div>
              <VoiceoverButton text={activeVoiceoverText} accentColor={accentColor} lang={voiceoverLang} />
            </div>

            <div className="flex flex-col gap-2">
              {/* French version row */}
              <div className="flex items-center justify-between gap-3 bg-bg-surface/40 border border-border-subtle rounded-xl p-3">
                <span className="text-xs text-text-secondary font-medium flex items-center gap-1.5">
                  <span className="text-sm">🇫🇷</span>
                  Français
                </span>
                <button
                  onClick={() => {
                    if (voiceoverLang === "fr") {
                      setShowFullScript(!showFullScript);
                    } else {
                      setVoiceoverLang("fr");
                      setShowFullScript(true);
                    }
                  }}
                  className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand hover:underline cursor-pointer"
                  style={{ color: accentColor }}
                >
                  {showFullScript && voiceoverLang === "fr" ? "Masquer" : "Afficher"}
                </button>
              </div>

              {/* Darija version row */}
              <div className="flex items-center justify-between gap-3 bg-bg-surface/40 border border-border-subtle rounded-xl p-3">
                <span className="text-xs text-text-secondary font-medium flex items-center gap-1.5">
                  <span className="text-sm">🇲🇦</span>
                  Darija
                </span>
                <button
                  onClick={() => {
                    if (voiceoverLang === "darija") {
                      setShowFullScript(!showFullScript);
                    } else {
                      setVoiceoverLang("darija");
                      setShowFullScript(true);
                    }
                  }}
                  className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand hover:underline cursor-pointer"
                  style={{ color: accentColor }}
                >
                  {showFullScript && voiceoverLang === "darija" ? "Masquer" : "Afficher"}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {showFullScript && (
                <motion.div
                  key={voiceoverLang}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden mt-2"
                >
                  <p className="text-sm leading-relaxed italic border-t border-border-subtle pt-3"
                    style={{ color: "var(--text-primary)", fontFamily: "serif" }}
                    dangerouslySetInnerHTML={{
                      __html: activeVoiceoverText.replace(
                        /\b(wach|zwin|dyal|bghit|kayen|zwina|mazel|safi|hna|mzian|ntuma|wash|fhamt|mzian)\b/gi,
                        (match: string) => `<span style="color:${accentColor};font-weight:600;font-style:normal">${match}</span>`
                      ),
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </PanelCard>

          {/* Soundtrack */}
          <PanelCard id="soundtrack-container" delay={0.16} accent={accentColor}>
            <div className="flex items-center justify-between">
              <div>
                <PanelLabel icon="🎵" label="Identité Sonore" color={accentColor} />
                <p className="text-sm font-bold italic -mt-1" style={{ fontFamily: "serif", color: "var(--text-primary)" }}>
                  "{soundtrackName}"
                </p>
                <p className="text-[9px] font-mono mt-1 uppercase" style={{ color: "var(--text-tertiary)" }}>
                  {soundtrackTempo} · {brandDNA.tone}
                </p>
              </div>
              <div className="flex items-center h-full">
                <Waveform isPlaying={isPlaying} color={accentColor} />
              </div>
            </div>
          </PanelCard>

          {/* Trends / Hashtags */}
          <PanelCard id="trends-container" delay={0.2} accent={accentColor2}>
            <div className="flex items-center justify-between mb-3">
              <PanelLabel icon="#" label="Trends" color={accentColor2} />
              {socialScript.hashtags.length > 3 && (
                <button
                  onClick={() => setShowAllHashtags(!showAllHashtags)}
                  className="text-[10px] font-mono font-bold uppercase tracking-wider hover:underline cursor-pointer"
                  style={{ color: accentColor2 }}
                >
                  {showAllHashtags ? "Masquer" : `+ Voir tous (${socialScript.hashtags.length})`}
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {(showAllHashtags ? socialScript.hashtags : socialScript.hashtags.slice(0, 3)).map((tag, i) => (
                <motion.button key={i} onClick={() => copyTag(tag)}
                  className="px-3 py-1.5 rounded-full text-[11px] font-mono transition-all"
                  style={{ background: copiedTag === tag ? accentColor2 : "var(--bg-surface)", color: copiedTag === tag ? "var(--bg-base)" : accentColor2, border: `1px solid ${accentColor2}35` }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {tag}
                </motion.button>
              ))}
            </div>
          </PanelCard>

          {/* Director notes */}
          <PanelCard delay={0.25} accent="var(--border-strong)">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs">📋</span>
                <span className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-text-tertiary">Instructions de tournage</span>
              </div>
              <button
                onClick={() => setShowFullNotes(!showFullNotes)}
                className="text-[10px] font-mono font-bold uppercase tracking-wider text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
              >
                {showFullNotes ? "Masquer" : "Afficher"}
              </button>
            </div>

            <AnimatePresence>
              {showFullNotes && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden mt-2"
                >
                  <div className="flex flex-col gap-2 border-t border-border-subtle pt-2">
                    {directorNotes.map((note, i) => (
                      <motion.div key={i} className="flex gap-3 items-start"
                        initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}>
                        <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
                        <p className="text-[11px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>{note}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <motion.div className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }}
                      animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <span className="text-[9px] font-mono uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
                      AI Director Active — Analyzing composition
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </PanelCard>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-12 pt-6 flex justify-between items-center" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <button onClick={prevStep}
          className="text-[10px] font-mono uppercase tracking-widest transition-colors"
          style={{ color: "var(--text-tertiary)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}>
          ← Retour
        </button>
        <motion.button id="script-next-btn" onClick={nextStep}
          className="px-10 py-4 rounded-full text-sm font-bold"
          style={{ background: "var(--brand)", color: "#fff", fontFamily: "var(--font-ui)" }}
          whileHover={{ scale: 1.04, boxShadow: "var(--shadow-glow)" }} whileTap={{ scale: 0.97 }}>
          Finaliser mon kit →
        </motion.button>
      </div>
    </div>
  );
}

































// "use client";

// import { useStudioStore } from "../../store/useStudioStore";
// import { useState, useEffect, useRef } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useMotionValue,
//   useSpring,
//   useTransform,
// } from "framer-motion";

// // ─── Helpers ──────────────────────────────────────────────────────────────────
// function paletteGradient(hex1: string, hex2: string, angle = 135) {
//   return `linear-gradient(${angle}deg, ${hex1}dd 0%, ${hex2}aa 100%)`;
// }

// function buildSceneGradients(palette: Array<{ hex: string; role?: string }>) {
//   const colors = palette.map((c) => c.hex);
//   const c = (i: number) => colors[i] ?? "#333";
//   return [
//     paletteGradient(c(0), c(2), 135),
//     paletteGradient(c(1), c(0), 160),
//     paletteGradient(c(2), c(3), 120),
//   ];
// }

// // ─── Waveform ────────────────────────────────────────────────────────────────
// function Waveform({ isPlaying, color }: { isPlaying: boolean; color: string }) {
//   const heights = useRef(Array.from({ length: 14 }, () => 4 + Math.random() * 16));
//   return (
//     <div className="flex items-end gap-[2px] h-6">
//       {heights.current.map((h, i) => (
//         <motion.div
//           key={i}
//           className="w-[2px] rounded-full"
//           style={{ background: color }}
//           animate={
//             isPlaying
//               ? { height: [`4px`, `${h}px`, `4px`], opacity: [0.4, 1, 0.4] }
//               : { height: "4px", opacity: 0.3 }
//           }
//           transition={{ duration: 0.6 + (i % 5) * 0.1, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
//         />
//       ))}
//     </div>
//   );
// }

// // ─── Phone Mockup ─────────────────────────────────────────────────────────────
// function PhoneMockup({
//   scenes, activeScene, brandName, accentColor, isPlaying,
// }: {
//   scenes: { gradient: string; voiceover: string; label: string; timeRange: string }[];
//   activeScene: number;
//   brandName: string;
//   accentColor: string;
//   isPlaying: boolean;
// }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const rotateX = useSpring(useTransform(mouseY, [-150, 150], [6, -6]), { stiffness: 180, damping: 28 });
//   const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-6, 6]), { stiffness: 180, damping: 28 });
//   const scene = scenes[activeScene];

//   return (
//     <motion.div
//       ref={ref}
//       onMouseMove={(e) => {
//         const rect = ref.current?.getBoundingClientRect();
//         if (!rect) return;
//         mouseX.set(e.clientX - rect.left - rect.width / 2);
//         mouseY.set(e.clientY - rect.top - rect.height / 2);
//       }}
//       onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
//       style={{ perspective: 1000, rotateX, rotateY, transformStyle: "preserve-3d" }}
//       initial={{ y: 60, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//       className="relative select-none"
//     >
//       {/* Glow */}
//       <div
//         className="absolute inset-0 rounded-[48px] blur-[50px] opacity-20 pointer-events-none"
//         style={{ background: scene.gradient, transform: "scale(0.85)" }}
//       />

//       {/* Phone frame */}
//       <div
//         className="relative w-[270px] rounded-[48px] overflow-hidden"
//         style={{
//           height: "540px",
//           background: "linear-gradient(160deg, #232323 0%, #0e0e0e 100%)",
//           boxShadow: "0 0 0 1.5px #3a3a3a, 0 40px 80px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08)",
//         }}
//       >
//         {/* Dynamic island */}
//         <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-30">
//           <div className="w-[88px] h-[28px] bg-black rounded-full flex items-center justify-center gap-2.5">
//             <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
//             <div className="w-2.5 h-2.5 rounded-full bg-[#111]" />
//           </div>
//         </div>

//         <AnimatePresence mode="wait">
//           <motion.div
//             key={activeScene}
//             className="absolute inset-0"
//             initial={{ opacity: 0, scale: 1.04 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.97 }}
//             transition={{ duration: 0.5 }}
//           >
//             <div className="absolute inset-0" style={{ background: scene.gradient }} />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

//             {/* REC indicator */}
//             <div className="absolute top-12 left-4 flex items-center gap-1.5 z-10">
//               <motion.div className="w-2 h-2 rounded-full bg-red-500"
//                 animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
//               <span className="text-red-400 text-[9px] font-bold tracking-widest">REC</span>
//             </div>

//             {/* Time */}
//             <div className="absolute top-12 right-4 z-10">
//               <span className="text-white/50 text-[9px] font-mono">{scene.timeRange}</span>
//             </div>

//             {/* Progress bar */}
//             <div className="absolute top-10 left-12 right-12 h-[2px] bg-white/10 rounded z-10">
//               <motion.div className="h-full rounded" style={{ background: accentColor }}
//                 initial={{ width: "0%" }}
//                 animate={{ width: `${((activeScene + 1) / scenes.length) * 100}%` }}
//                 transition={{ duration: 0.5 }} />
//             </div>

//             {/* Caption area */}
//             <div className="absolute bottom-5 left-4 right-4 z-10">
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
//                   style={{ background: accentColor, borderColor: accentColor }}>
//                   {brandName.charAt(0).toUpperCase()}
//                 </div>
//                 <span className="text-white text-[11px] font-semibold">
//                   @{brandName.toLowerCase().replace(/\s+/g, "")}
//                 </span>
//               </div>
//               <AnimatePresence mode="wait">
//                 <motion.p key={activeScene + "-vo"}
//                   className="text-white text-sm font-bold leading-snug mb-1"
//                   style={{ fontFamily: "serif", textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}
//                   initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
//                   transition={{ duration: 0.4 }}>
//                   {scene.voiceover.length > 80 ? scene.voiceover.slice(0, 80) + "..." : scene.voiceover}
//                 </motion.p>
//               </AnimatePresence>
//               <p className="text-white/35 text-[8px] font-mono uppercase tracking-wide">
//                 {scene.label}
//               </p>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </motion.div>
//   );
// }

// // ─── Panel Card ───────────────────────────────────────────────────────────────
// function PanelCard({ children, delay = 0, accent = "var(--brand)", className = "" }: {
//   children: React.ReactNode; delay?: number; accent?: string; className?: string;
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 24 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//       className={`rounded-2xl p-4 relative overflow-hidden ${className}`}
//       style={{
//         background: "var(--bg-elevated)",
//         border: "1px solid var(--border-subtle)",
//       }}
//     >
//       <div className="absolute top-0 left-0 right-0 h-[1px]"
//         style={{ background: `linear-gradient(90deg, transparent 0%, ${accent}50 50%, transparent 100%)` }} />
//       {children}
//     </motion.div>
//   );
// }

// function PanelLabel({ icon, label, color = "var(--brand)" }: { icon: string; label: string; color?: string }) {
//   return (
//     <div className="flex items-center gap-2 mb-3">
//       <span className="text-xs">{icon}</span>
//       <span className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase" style={{ color }}>
//         {label}
//       </span>
//     </div>
//   );
// }

// // ─── Main ─────────────────────────────────────────────────────────────────────
// export default function Step5SocialScript() {
//   const { generatedBrand, selectedSlogan, nextStep, prevStep } = useStudioStore();
//   const [activeScene, setActiveScene] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);

//   if (!generatedBrand) return null;

//   const { socialScript, brandDNA } = generatedBrand;
//   const brandName = (generatedBrand as any).brandName || generatedBrand.id || "Brand";

//   // ✅ CLEAN AUDIO SCRIPT (as per your spec)
//   const audioScript = [
//     selectedSlogan || brandDNA.slogans[0],                                    // HOOK
//     (brandDNA as any).description || "Une marque pensée pour l'excellence.", // PRODUCT
//     "Disponible maintenant."                                                   // CTA
//   ];

//   const accentColor = brandDNA.palette[0]?.hex || "var(--brand)";
//   const sceneGradients = buildSceneGradients(brandDNA.palette);

//   // ✅ 3 SCENES ONLY: Hook → Product → CTA
//   const scenes = [
//     { 
//       label: "HOOK", 
//       timeRange: "00:00 → 00:03", 
//       gradient: sceneGradients[0], 
//       voiceover: audioScript[0],
//     },
//     { 
//       label: "PRODUIT", 
//       timeRange: "00:03 → 00:08", 
//       gradient: sceneGradients[1], 
//       voiceover: audioScript[1],
//     },
//     { 
//       label: "CTA", 
//       timeRange: "00:08 → 00:10", 
//       gradient: sceneGradients[2], 
//       voiceover: audioScript[2],
//     },
//   ];

//   const directorNotes = [
//     `Ouverture : ${audioScript[0].slice(0, 60)}`,
//     `Message produit : ${audioScript[1].slice(0, 60)}`,
//     `Appel à l'action : ${audioScript[2]}`,
//   ];

//   // Soundtrack info from AI or fallback
//   const hasSoundtrack = !!(socialScript as any).soundtrack?.trackName;
//   const soundtrackName = hasSoundtrack 
//     ? (socialScript as any).soundtrack.trackName 
//     : `${brandName} — Musique Originale`;
//   const soundtrackDesc = hasSoundtrack 
//     ? (socialScript as any).soundtrack.description 
//     : `Ambiance ${brandDNA.tone.toLowerCase()}`;
//   const soundtrackTempo = hasSoundtrack 
//     ? (socialScript as any).soundtrack.tempo 
//     : "90 BPM";

//   useEffect(() => {
//     if (!isPlaying) { 
//       if (intervalRef.current) clearInterval(intervalRef.current); 
//       return; 
//     }
//     intervalRef.current = setInterval(() => setActiveScene((p) => (p + 1) % 3), 3500);
//     return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
//   }, [isPlaying]);

//   return (
//     <div className="w-full min-h-screen flex flex-col px-4 md:px-8 py-8"
//       style={{ background: "var(--bg-base)" }}>

//       {/* Header */}
//       <motion.div className="mb-10" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
//         <span className="text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-5"
//           style={{ border: "1px solid var(--border-default)", color: "var(--text-tertiary)" }}>
//           Étape 05 — Script Social
//         </span>
//         <h2 className="text-4xl md:text-5xl font-bold italic leading-tight"
//           style={{ fontFamily: "var(--font-display, serif)", color: "var(--text-primary)" }}>
//           {brandName}{" "}
//           <span style={{ color: accentColor }}>en 10 secondes.</span>
//         </h2>
//         <p className="text-sm mt-2 font-mono" style={{ color: "var(--text-tertiary)" }}>
//           Hook → Produit → CTA
//         </p>
//       </motion.div>

//       <div className="flex flex-col lg:flex-row gap-8 items-start">

//         {/* Phone Preview */}
//         <div className="flex flex-col items-center gap-5 flex-shrink-0 mx-auto lg:mx-0">
//           <PhoneMockup 
//             scenes={scenes} 
//             activeScene={activeScene} 
//             brandName={brandName} 
//             accentColor={accentColor} 
//             isPlaying={isPlaying} 
//           />

//           {/* Scene selector */}
//           <div className="flex items-center gap-3">
//             {scenes.map((s, idx) => (
//               <button key={idx} onClick={() => { setActiveScene(idx); setIsPlaying(false); }}
//                 className="flex flex-col items-center gap-1.5 group">
//                 <motion.div className="rounded-full"
//                   style={{ 
//                     width: idx === activeScene ? "28px" : "6px", 
//                     height: "4px",
//                     background: idx === activeScene ? accentColor : "var(--border-default)",
//                     transition: "all 0.3s" 
//                   }} 
//                 />
//                 <span className="text-[8px] font-mono transition-colors"
//                   style={{ color: idx === activeScene ? "var(--text-secondary)" : "var(--text-tertiary)" }}>
//                   {s.label}
//                 </span>
//               </button>
//             ))}
//           </div>

//           {/* Play/Pause */}
//           <button onClick={() => setIsPlaying((p) => !p)}
//             className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest transition-colors"
//             style={{ color: isPlaying ? accentColor : "var(--text-tertiary)" }}>
//             <span>{isPlaying ? "⏸" : "▶"}</span>
//             {isPlaying ? "Pause" : "Lancer"}
//           </button>
//         </div>

//         {/* Right Panels */}
//         <div className="flex-1 flex flex-col gap-3 w-full min-w-0">

//           {/* Current Scene */}
//           <PanelCard accent={accentColor}>
//             <PanelLabel icon="🎬" label="Scène Active" color={accentColor} />
//             <div className="flex items-center gap-3 flex-wrap">
//               <span className="px-3 py-1 rounded-lg text-xs font-bold"
//                 style={{ background: accentColor + "22", color: accentColor, border: `1px solid ${accentColor}40` }}>
//                 {scenes[activeScene].label}
//               </span>
//               <span className="text-[10px] font-mono" style={{ color: "var(--text-tertiary)" }}>
//                 {scenes[activeScene].timeRange}
//               </span>
//               <div className="flex gap-1 ml-auto">
//                 {scenes.map((_, i) => (
//                   <div key={i} className="w-2 h-2 rounded-full"
//                     style={{ background: i === activeScene ? accentColor : "var(--border-default)" }} />
//                 ))}
//               </div>
//             </div>
//             <AnimatePresence mode="wait">
//               <motion.p key={activeScene} className="text-sm mt-3 leading-relaxed"
//                 style={{ color: "var(--text-secondary)" }}
//                 initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
//                 transition={{ duration: 0.3 }}>
//                 {scenes[activeScene].voiceover}
//               </motion.p>
//             </AnimatePresence>
//           </PanelCard>

//           {/* Audio Script */}
//           <PanelCard delay={0.08} accent={accentColor}>
//             <PanelLabel icon="🎤" label="Script Audio" color={accentColor} />
//             <div className="space-y-3">
//               {audioScript.map((line, i) => (
//                 <motion.div key={i}
//                   className="flex gap-3 items-start p-3 rounded-lg"
//                   style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
//                   initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.1 + i * 0.08 }}>
//                   <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
//                     style={{ background: accentColor + "22", color: accentColor }}>
//                     {i + 1}
//                   </div>
//                   <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
//                     {line}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//             <div className="mt-3 p-2 rounded bg-amber-500/10 border border-amber-500/20">
//               <p className="text-[10px] font-mono text-amber-600 dark:text-amber-400">
//                 💡 Ce texte sera lu par la voix off TikTok
//               </p>
//             </div>
//           </PanelCard>

//           {/* Soundtrack */}
//           <PanelCard delay={0.12} accent={accentColor}>
//             <PanelLabel icon="🎵" label="Identité Sonore" color={accentColor} />
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-base font-bold italic" style={{ fontFamily: "serif", color: "var(--text-primary)" }}>
//                   "{soundtrackName}"
//                 </p>
//                 <p className="text-[10px] font-mono mt-1 uppercase" style={{ color: "var(--text-tertiary)" }}>
//                   {soundtrackTempo}
//                 </p>
//               </div>
//               <Waveform isPlaying={isPlaying} color={accentColor} />
//             </div>
//             <p className="text-[11px] mt-3 leading-relaxed border-l-2 pl-3"
//               style={{ color: "var(--text-secondary)", borderColor: accentColor + "40" }}>
//               {soundtrackDesc}
//             </p>
//           </PanelCard>

//           {/* Director Notes */}
//           <PanelCard delay={0.16} accent="var(--border-strong)">
//             <PanelLabel icon="(●)" label="Notes de Direction" color="var(--text-tertiary)" />
//             <div className="flex flex-col gap-2">
//               {directorNotes.map((note, i) => (
//                 <motion.div key={i} className="flex gap-3 items-start"
//                   initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.2 + i * 0.08 }}>
//                   <div className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: accentColor }} />
//                   <p className="text-[11px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
//                     {note}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </PanelCard>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="mt-12 pt-6 flex justify-between items-center"
//         style={{ borderTop: "1px solid var(--border-subtle)" }}>
//         <button onClick={prevStep}
//           className="text-[10px] font-mono uppercase tracking-widest transition-colors"
//           style={{ color: "var(--text-tertiary)" }}
//           onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
//           onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}>
//           ← Retour
//         </button>
//         <motion.button onClick={nextStep}
//           className="px-10 py-4 rounded-full text-sm font-bold"
//           style={{ background: "var(--brand)", color: "#fff" }}
//           whileHover={{ scale: 1.04 }}
//           whileTap={{ scale: 0.97 }}>
//           Finaliser mon kit →
//         </motion.button>
//       </div>
//     </div>
//   );
// }