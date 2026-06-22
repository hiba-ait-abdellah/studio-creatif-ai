// "use client";

// import { useStudioStore } from "../../store/useStudioStore";
// import { useState, useRef } from "react";
// import { Mic, MicOff, Loader2 } from "lucide-react";

// export default function Step1Brief() {
//   const {
//     briefText,
//     setBriefText,
//     selectedSector,
//     setSelectedSector,
//     selectedKeywords,
//     toggleKeyword,
//     nextStep,
//   } = useStudioStore();

//   const [isRecording, setIsRecording] = useState(false);
//   const [isTranscribing, setIsTranscribing] = useState(false);
//   const [audioError, setAudioError] = useState<string | null>(null);
//   const mediaRecorderRef = useRef<MediaRecorder | null>(null);
//   const chunksRef = useRef<Blob[]>([]);

//   const handleNext = () => {
//     if (!selectedSector) {
//       alert("Veuillez sélectionner un secteur");
//       return;
//     }
//     nextStep();
//   };

//   const startRecording = async () => {
//     setAudioError(null);
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//       const mediaRecorder = new MediaRecorder(stream);
//       mediaRecorderRef.current = mediaRecorder;
//       chunksRef.current = [];

//       mediaRecorder.ondataavailable = (e) => {
//         if (e.data.size > 0) chunksRef.current.push(e.data);
//       };

//       mediaRecorder.onstop = async () => {
//         stream.getTracks().forEach((t) => t.stop());
//         const blob = new Blob(chunksRef.current, { type: "audio/webm" });
//         await transcribeAudio(blob);
//       };

//       mediaRecorder.start();
//       setIsRecording(true);
//     } catch {
//       setAudioError("Microphone inaccessible. Vérifiez les permissions.");
//     }
//   };

//   const stopRecording = () => {
//     if (mediaRecorderRef.current && isRecording) {
//       mediaRecorderRef.current.stop();
//       setIsRecording(false);
//       setIsTranscribing(true);
//     }
//   };

//   const transcribeAudio = async (blob: Blob) => {
//     try {
//       const formData = new FormData();
//       formData.append("audio", blob, "audio.webm");
//       const res = await fetch("/api/speech", { method: "POST", body: formData });
//       const data = await res.json();
//       if (data.text) {
//         setBriefText((briefText ? briefText + " " : "") + data.text);
//       } else {
//         setAudioError("Transcription échouée. Réessayez.");
//       }
//     } catch {
//       setAudioError("Erreur de connexion. Réessayez.");
//     } finally {
//       setIsTranscribing(false);
//     }
//   };

//   const handleMicClick = () => {
//     if (isRecording) stopRecording();
//     else startRecording();
//   };

//   const quickExamples = [
//     "🫙 Huile d'argan bio Taroudant",
//     "🏄 Surf Camp Taghazout",
//     "🍯 Miel du Souss",
//   ];

//   const sectors = [
//     "cosmétique","épicerie fine","artisanat","mode","agriculture","tourisme","boisson",
//   ];
//   const popularKeywords = [
//     "argan","huile","bio","safran","miel","argent","tapis","laine","terroir",
//   ];

//   return (
//     <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto py-10">

//       {/* Header */}
//       <div className="text-center">
//         <span
//           className="inline-block text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
//           style={{
//             background: "var(--brand-subtle)",
//             color: "var(--brand)",
//             border: "1px solid var(--brand)",
//           }}
//         >
//           Studio Créatif ✦ Souss-Massa
//         </span>
//         <h1
//           className="text-5xl md:text-6xl font-bold tracking-tight mb-3"
//           style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
//         >
//           Décrivez votre produit.
//         </h1>
//         <p style={{ color: "var(--text-secondary)" }} className="text-lg">
//           L'IA crée votre marque complète en 3 minutes
//         </p>
//       </div>

//       {/* Sector selector */}
//       <div>
//         <label
//           className="block text-xs font-semibold uppercase tracking-widest mb-3"
//           style={{ color: "var(--text-tertiary)" }}
//         >
//           Secteur d'activité
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {sectors.map((sec) => (
//             <button
//               key={sec}
//               onClick={() => setSelectedSector(sec)}
//               className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
//               style={{
//                 background: selectedSector === sec ? "var(--brand)" : "var(--bg-surface)",
//                 color: selectedSector === sec ? "#fff" : "var(--text-primary)",
//                 border: selectedSector === sec
//                   ? "1.5px solid var(--brand)"
//                   : "1.5px solid var(--border-default)",
//                 transform: selectedSector === sec ? "scale(1.04)" : "scale(1)",
//               }}
//             >
//               {sec.charAt(0).toUpperCase() + sec.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Brief textarea + mic */}
//       <div>
//         <label
//           className="block text-xs font-semibold uppercase tracking-widest mb-3"
//           style={{ color: "var(--text-tertiary)" }}
//         >
//           Votre Brief
//         </label>
//         <div className="relative">
//           <textarea
//             value={briefText}
//             onChange={(e) => setBriefText(e.target.value)}
//             placeholder="Ex: Je souhaite lancer une marque d'huile d'argan bio premium, pressée à froid à Taroudant..."
//             rows={4}
//             className="w-full p-5 pr-16 text-base outline-none transition-all duration-300 resize-none"
//             style={{
//               background: "var(--bg-elevated)",
//               border: "2px solid var(--border-default)",
//               borderRadius: "20px",
//               color: "var(--text-primary)",
//               fontFamily: "var(--font-ui)",
//             }}
//             onFocus={(e) => {
//               e.currentTarget.style.borderColor = "var(--brand)";
//               e.currentTarget.style.boxShadow = "var(--shadow-glow)";
//             }}
//             onBlur={(e) => {
//               e.currentTarget.style.borderColor = "var(--border-default)";
//               e.currentTarget.style.boxShadow = "none";
//             }}
//           />

//           {/* Mic button — inside textarea corner */}
//           <button
//             onClick={handleMicClick}
//             disabled={isTranscribing}
//             title={isRecording ? "Arrêter l'enregistrement" : "Dicter votre brief"}
//             className="absolute bottom-4 right-4 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
//             style={{
//               background: isRecording
//                 ? "#EF4444"
//                 : isTranscribing
//                 ? "var(--bg-surface)"
//                 : "var(--bg-surface)",
//               border: isRecording
//                 ? "2px solid #EF4444"
//                 : "2px solid var(--border-default)",
//               color: isRecording ? "#fff" : "var(--text-secondary)",
//               transform: isRecording ? "scale(1.1)" : "scale(1)",
//               boxShadow: isRecording ? "0 0 16px rgba(239,68,68,0.4)" : "none",
//             }}
//           >
//             {isTranscribing ? (
//               <Loader2 size={18} className="animate-spin" />
//             ) : isRecording ? (
//               <MicOff size={18} />
//             ) : (
//               <Mic size={18} />
//             )}
//           </button>
//         </div>

//         {/* Status messages */}
//         {isRecording && (
//           <p className="text-xs mt-2 flex items-center gap-1.5" style={{ color: "#EF4444" }}>
//             <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
//             Enregistrement en cours... Cliquez à nouveau pour arrêter
//           </p>
//         )}
//         {isTranscribing && (
//           <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>
//             Transcription en cours...
//           </p>
//         )}
//         {audioError && (
//           <p className="text-xs mt-2" style={{ color: "#EF4444" }}>
//             ⚠ {audioError}
//           </p>
//         )}

//         {/* Character count */}
//         <div className="flex justify-between mt-2">
//           <div className="flex gap-2">
//             {quickExamples.map((ex) => (
//               <button
//                 key={ex}
//                 onClick={() => setBriefText(ex.replace(/^[^\s]+ /, ""))}
//                 className="text-xs px-3 py-1 rounded-full transition-all"
//                 style={{
//                   background: "var(--bg-surface)",
//                   border: "1px solid var(--border-default)",
//                   color: "var(--text-secondary)",
//                 }}
//               >
//                 {ex}
//               </button>
//             ))}
//           </div>
//           <span
//             className="text-xs font-mono self-end"
//             style={{ color: "var(--text-tertiary)" }}
//           >
//             {briefText.length} car.
//           </span>
//         </div>
//       </div>

//       {/* Keywords */}
//       <div>
//         <label
//           className="block text-xs font-semibold uppercase tracking-widest mb-3"
//           style={{ color: "var(--text-tertiary)" }}
//         >
//           Mots-clés suggérés
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {popularKeywords.map((kw) => {
//             const isSelected = selectedKeywords.includes(kw);
//             return (
//               <button
//                 key={kw}
//                 onClick={() => toggleKeyword(kw)}
//                 className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
//                 style={{
//                   background: isSelected ? "var(--brand-subtle)" : "var(--bg-surface)",
//                   border: isSelected
//                     ? "1.5px solid var(--brand)"
//                     : "1.5px solid var(--border-default)",
//                   color: isSelected ? "var(--brand)" : "var(--text-secondary)",
//                   fontWeight: isSelected ? "600" : "400",
//                 }}
//               >
//                 #{kw}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* CTA */}
//       <div className="flex justify-end">
//         <button
//           onClick={handleNext}
//           disabled={!selectedSector}
//           className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
//           style={{
//             background: selectedSector ? "var(--brand)" : "var(--border-default)",
//             color: selectedSector ? "#fff" : "var(--text-tertiary)",
//             cursor: selectedSector ? "pointer" : "not-allowed",
//             fontFamily: "var(--font-ui)",
//           }}
//           onMouseEnter={(e) => {
//             if (selectedSector) {
//               e.currentTarget.style.transform = "scale(1.03)";
//               e.currentTarget.style.boxShadow = "var(--shadow-glow)";
//             }
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.transform = "scale(1)";
//             e.currentTarget.style.boxShadow = "none";
//           }}
//         >
//           Générer ma marque →
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// All available sectors with icons
const ALL_SECTORS = [
  { id: "cosmétique",    icon: "🧴", label: "Cosmétique" },
  { id: "épicerie fine", icon: "🫙", label: "Épicerie Fine" },
  { id: "artisanat",     icon: "🏺", label: "Artisanat" },
  { id: "mode",          icon: "👗", label: "Mode" },
  { id: "agriculture",   icon: "🌿", label: "Agriculture" },
  { id: "tourisme",      icon: "🏄", label: "Tourisme" },
  { id: "boisson",       icon: "🍯", label: "Boisson" },
  { id: "bien-être",     icon: "✨", label: "Bien-être" },
  { id: "gastronomie",   icon: "🍽️", label: "Gastronomie" },
  { id: "tech",          icon: "💡", label: "Tech & Digital" },
];

// Keyword → sector scoring (client-side, instant)
function scoreSectors(text: string): Array<{ sector: typeof ALL_SECTORS[0]; score: number; reason: string }> {
  const t = text.toLowerCase();

  const rules: Array<{ keywords: string[]; sectorId: string; reason: string }> = [
    { keywords: ["argan","huile","sérum","crème","soin","cosmé","parfum","beauté","peau","cheveux","baume","rose","kérat"], sectorId: "cosmétique",    reason: "Produit de soin ou beauté détecté" },
    { keywords: ["safran","miel","amlou","épice","confiture","huile olive","noix","fruit","terroir","artisan","gourmet","bio","natur"], sectorId: "épicerie fine", reason: "Produit alimentaire premium détecté" },
    { keywords: ["zellige","poterie","tapis","bijou","argent","cuir","babouche","tissu","broderie","artisan","céramique","berbère"], sectorId: "artisanat",     reason: "Produit artisanal ou traditionnel" },
    { keywords: ["vêtement","robe","caftan","mode","djellaba","textile","habit","style","look","collection"], sectorId: "mode",          reason: "Produit textile ou mode" },
    { keywords: ["farm","ferme","olivie","arganier","culture","récolte","plantation","semence","agricol","cactus"], sectorId: "agriculture",   reason: "Activité agricole ou primaire" },
    { keywords: ["surf","camp","hôte","riad","lodge","voyage","excursion","randonnée","taghazout","atlas","sahara","tourisme"], sectorId: "tourisme",      reason: "Service touristique ou hospitalité" },
    { keywords: ["eau","café","thé","jus","limonade","boisson","soda","infusion","tisane"], sectorId: "boisson",       reason: "Boisson ou breuvage" },
    { keywords: ["yoga","spa","massage","bien","hammam","détox","méditation","wellness","retraite"], sectorId: "bien-être",     reason: "Bien-être et relaxation" },
    { keywords: ["restaurant","food","cuisine","chef","plat","gourmet","gastrono","traiteur"], sectorId: "gastronomie",   reason: "Restauration ou gastronomie" },
    { keywords: ["app","digital","tech","startup","saas","platform","ia","ai","logiciel","site","web"], sectorId: "tech",          reason: "Produit ou service digital" },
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
  } = useStudioStore();

  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (briefText || selectedSector) {
      setHasStarted(true);
    }
  }, []);

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<ReturnType<typeof scoreSectors>>([]);
  const [showAllSectors, setShowAllSectors] = useState(false);
  const [justSelected, setJustSelected] = useState<string | null>(null);
  
  // AI CLASSIFICATION
  const [isClassifying, setIsClassifying] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced sector suggestion on text change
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
      setAiSuggestion(null); // Clear AI suggestion when brief changes
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [briefText]);

  const handleSelectSector = (sectorId: string) => {
    // Clear custom sector when selecting from standard list
    setCustomSectorLabel(null);
    setSelectedSector(sectorId);
    setJustSelected(sectorId);
    setTimeout(() => setJustSelected(null), 800);
  };

  // AI-powered sector classification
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
        // Try to match with existing sectors
        const match = ALL_SECTORS.find(s => 
          s.label.toLowerCase().includes(data.sector.toLowerCase()) ||
          s.id.toLowerCase().includes(data.sector.toLowerCase())
        );

        if (match) {
          // Clear any custom sector
          setCustomSectorLabel(null);
          // Select matched sector
          handleSelectSector(match.id);
          setAiSuggestion(`✨ L'IA a analysé votre brief et recommande: ${match.label}`);
        } else {
          // AI suggests new category
          const customLabel = data.suggestedCategory || data.sector;
          const customId = `custom-${customLabel.toLowerCase().replace(/\s+/g, '-')}`;
          
          // Clear standard sector selection & set custom
          setSelectedSector(customId);
          setCustomSectorLabel(customLabel);
          
          setAiSuggestion(
            `✨ L'IA a détecté un nouveau secteur: "${customLabel}"\n` +
            `Raison: ${data.reasoning}\n\n` +
            `✅ Secteur personnalisé sélectionné. Vous pouvez continuer.`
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

  const popularKeywords = ["argan","huile","bio","safran","miel","argent","tapis","laine","terroir"];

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
            className="fixed inset-0 -z-10 bg-[#F5F4F0] dark:bg-[#12100E]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="hero"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center px-4 py-16 md:py-24 w-full max-w-4xl mx-auto z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full bg-neutral-200/50 dark:bg-neutral-800/50 text-neutral-800 dark:text-neutral-200 border border-neutral-300/30 dark:border-neutral-700/30 backdrop-blur-sm shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                Studio Créatif ✦ Souss-Massa
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05] text-neutral-900 dark:text-neutral-50 font-display"
            >
              Créez votre identité de marque en minutes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg md:text-xl font-normal max-w-xl mb-12 text-neutral-600 dark:text-neutral-400 font-sans"
            >
              L'IA génère votre marque complète en 3 minutes
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <motion.button
                onClick={() => setHasStarted(true)}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 12px 30px rgba(249, 115, 22, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
                className="px-10 py-5 rounded-full text-lg font-bold text-white bg-brand hover:bg-brand-hover transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Commencer →
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 w-full max-w-2xl mx-auto py-10"
          >
            {/* Header */}
            <div className="text-center">
              <span className="inline-block text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
                style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}>
                Studio Créatif ✦ Souss-Massa
              </span>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3"
                style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                Décrivez votre produit.
              </h1>
              <p style={{ color: "var(--text-secondary)" }} className="text-lg">
                L'IA crée votre marque complète en 3 minutes
              </p>
            </div>

            {/* Brief textarea + mic */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--text-tertiary)" }}>
                Votre Brief
              </label>
              <div className="relative">
                <textarea
                  value={briefText}
                  onChange={(e) => setBriefText(e.target.value)}
                  placeholder="Ex: Je souhaite lancer une marque d'huile d'argan bio premium, pressée à froid à Taroudant..."
                  rows={4}
                  className="w-full p-5 pr-16 text-base outline-none transition-all duration-300 resize-none"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "2px solid var(--border-default)",
                    borderRadius: "20px",
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-ui)",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--brand)";
                    e.currentTarget.style.boxShadow = "var(--shadow-glow)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-default)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <button onClick={isRecording ? stopRecording : startRecording}
                  disabled={isTranscribing}
                  className="absolute bottom-4 right-4 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: isRecording ? "#EF4444" : "var(--bg-surface)",
                    border: isRecording ? "2px solid #EF4444" : "2px solid var(--border-default)",
                    color: isRecording ? "#fff" : "var(--text-secondary)",
                    transform: isRecording ? "scale(1.1)" : "scale(1)",
                    boxShadow: isRecording ? "0 0 16px rgba(239,68,68,0.4)" : "none",
                  }}>
                  {isTranscribing ? <Loader2 size={18} className="animate-spin" /> :
                   isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                </button>
              </div>

              {isRecording && (
                <p className="text-xs mt-2 flex items-center gap-1.5" style={{ color: "#EF4444" }}>
                  <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Enregistrement en cours... Cliquez à nouveau pour arrêter
                </p>
              )}
              {isTranscribing && <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>Transcription...</p>}
              {audioError && <p className="text-xs mt-2" style={{ color: "#EF4444" }}>⚠ {audioError}</p>}

              <div className="flex justify-between mt-2">
                <div className="flex gap-2 flex-wrap">
                  {quickExamples.map((ex) => (
                    <button key={ex} onClick={() => setBriefText(ex.replace(/^[^\s]+ /, ""))}
                      className="text-xs px-3 py-1 rounded-full transition-all"
                      style={{ background: "var(--bg-surface)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
                      {ex}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-mono self-end" style={{ color: "var(--text-tertiary)" }}>
                  {briefText.length} car.
                </span>
              </div>
            </div>

            {/* ── SECTOR SELECTOR ── */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--text-tertiary)" }}>
                  Secteur d'activité
                </label>
                {(selectedSectorObj || customSectorLabel) && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}>
                    {selectedSectorObj ? (
                      <>{selectedSectorObj.icon} {selectedSectorObj.label} ✓</>
                    ) : (
                      <>🧠 {customSectorLabel} ✓</>
                    )}
                  </motion.span>
                )}
              </div>

              <AnimatePresence mode="wait">
                {/* KEYWORD SUGGESTIONS (instant) */}
                {suggestions.length > 0 && !showAllSectors ? (
                  <motion.div
                    key="suggestions"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        animate={{ rotate: [0, 20, -20, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}>
                        <Sparkles size={13} style={{ color: "var(--brand)" }} />
                      </motion.div>
                      <span className="text-xs font-medium" style={{ color: "var(--brand)" }}>
                        Secteurs suggérés pour votre brief
                      </span>
                    </div>

                    {/* Suggestion cards */}
                    <div className="grid grid-cols-2 gap-3">
                      {suggestions.map((s, i) => {
                        const isSelected = selectedSector === s.sector.id && !customSectorLabel;
                        const isJust = justSelected === s.sector.id;
                        return (
                          <motion.button
                            key={s.sector.id}
                            onClick={() => handleSelectSector(s.sector.id)}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                            whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                            whileTap={{ scale: 0.97 }}
                            className="relative text-left p-4 rounded-2xl transition-all duration-200 overflow-hidden"
                            style={{
                              background: isSelected ? "var(--brand-subtle)" : "var(--bg-elevated)",
                              border: `2px solid ${isSelected ? "var(--brand)" : "var(--border-subtle)"}`,
                              boxShadow: isSelected ? "var(--shadow-glow)" : "var(--shadow-sm)",
                            }}
                          >
                            <AnimatePresence>
                              {isSelected && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                                  style={{ background: "var(--brand)" }}>
                                  <span className="text-white text-[10px]">✓</span>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            <AnimatePresence>
                              {isJust && (
                                <motion.div
                                  className="absolute inset-0 pointer-events-none"
                                  initial={{ opacity: 1 }}
                                  animate={{ opacity: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.6 }}
                                  style={{ background: "var(--brand)", borderRadius: "inherit" }}
                                />
                              )}
                            </AnimatePresence>

                            <div className="flex items-start gap-3">
                              <span className="text-2xl">{s.sector.icon}</span>
                              <div>
                                <p className="text-sm font-semibold"
                                  style={{ color: isSelected ? "var(--brand)" : "var(--text-primary)" }}>
                                  {s.sector.label}
                                </p>
                                <p className="text-[11px] mt-0.5 leading-snug"
                                  style={{ color: "var(--text-tertiary)" }}>
                                  {s.reason}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-1 mt-3">
                              {Array.from({ length: Math.min(s.score, 5) }).map((_, j) => (
                                <motion.div key={j}
                                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                                  transition={{ delay: i * 0.07 + j * 0.05, type: "spring" }}
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ background: isSelected ? "var(--brand)" : "var(--border-strong)" }} />
                              ))}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => setShowAllSectors(true)}
                      className="mt-3 text-xs flex items-center gap-1 transition-colors"
                      style={{ color: "var(--text-tertiary)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
                    >
                      Voir tous les secteurs →
                    </button>
                  </motion.div>

                ) : (
                  /* ALL SECTORS GRID */
                  <motion.div
                    key="all"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {briefText.length < 8 && (
                      <p className="text-xs mb-3 flex items-center gap-1.5"
                        style={{ color: "var(--text-tertiary)" }}>
                        <Sparkles size={11} style={{ color: "var(--brand)" }} />
                        Commencez à décrire votre produit pour des suggestions personnalisées
                      </p>
                    )}
                    {showAllSectors && (
                      <button onClick={() => setShowAllSectors(false)}
                        className="text-xs mb-3 flex items-center gap-1"
                        style={{ color: "var(--brand)" }}>
                        ← Retour aux suggestions
                      </button>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {ALL_SECTORS.map((sec) => {
                        const isSelected = selectedSector === sec.id && !customSectorLabel;
                        return (
                          <motion.button
                            key={sec.id}
                            onClick={() => handleSelectSector(sec.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
                            style={{
                              background: isSelected ? "var(--brand)" : "var(--bg-surface)",
                              color: isSelected ? "#fff" : "var(--text-primary)",
                              border: isSelected ? "1.5px solid var(--brand)" : "1.5px solid var(--border-default)",
                              boxShadow: isSelected ? "var(--shadow-glow)" : "none",
                            }}>
                            <span>{sec.icon}</span>
                            {sec.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ONE SIMPLE AI BUTTON — Always visible when brief has text */}
              {briefText.length >= 15 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <button
                    onClick={handleAIClassification}
                    disabled={isClassifying}
                    className="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    style={{
                      background: isClassifying ? "var(--bg-surface)" : "linear-gradient(135deg, var(--brand) 0%, #8B5CF6 100%)",
                      color: "#fff",
                      border: "none",
                      cursor: isClassifying ? "not-allowed" : "pointer",
                      boxShadow: isClassifying ? "none" : "0 4px 12px rgba(139, 92, 246, 0.3)",
                    }}
                    onMouseEnter={(e) => {
                      if (!isClassifying) {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 6px 20px rgba(139, 92, 246, 0.4)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = isClassifying ? "none" : "0 4px 12px rgba(139, 92, 246, 0.3)";
                    }}
                  >
                    {isClassifying ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        L'IA analyse votre brief...
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        {suggestions.length > 0 
                          ? "Pas satisfait ? Laissez l'IA analyser" 
                          : "Laissez l'IA analyser votre brief"}
                      </>
                    )}
                  </button>

                  {/* AI Result */}
                  {aiSuggestion && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 text-xs p-4 rounded-xl whitespace-pre-line"
                      style={{
                        background: "linear-gradient(135deg, var(--brand-subtle) 0%, rgba(139, 92, 246, 0.1) 100%)",
                        color: "var(--text-primary)",
                        border: "1.5px solid var(--brand)",
                        boxShadow: "var(--shadow-sm)",
                      }}
                    >
                      {aiSuggestion}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--text-tertiary)" }}>
                Mots-clés suggérés
              </label>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((kw) => {
                  const isSelected = selectedKeywords.includes(kw);
                  return (
                    <button key={kw} onClick={() => toggleKeyword(kw)}
                      className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
                      style={{
                        background: isSelected ? "var(--brand-subtle)" : "var(--bg-surface)",
                        border: isSelected ? "1.5px solid var(--brand)" : "1.5px solid var(--border-default)",
                        color: isSelected ? "var(--brand)" : "var(--text-secondary)",
                        fontWeight: isSelected ? "600" : "400",
                      }}>
                      #{kw}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="flex justify-end">
              <button onClick={handleNext} disabled={!selectedSector}
                className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
                style={{
                  background: selectedSector ? "var(--brand)" : "var(--border-default)",
                  color: selectedSector ? "#fff" : "var(--text-tertiary)",
                  cursor: selectedSector ? "pointer" : "not-allowed",
                  fontFamily: "var(--font-ui)",
                }}
                onMouseEnter={(e) => {
                  if (selectedSector) {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = "var(--shadow-glow)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                Générer ma marque →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}