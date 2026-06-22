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

// "use client";

// import { useStudioStore } from "../../store/useStudioStore";
// import { useState, useRef, useEffect } from "react";
// import { Mic, MicOff, Loader2, Sparkles } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // All available sectors with icons
// const ALL_SECTORS = [
//   { id: "cosmétique",    icon: "🧴", label: "Cosmétique" },
//   { id: "épicerie fine", icon: "🫙", label: "Épicerie Fine" },
//   { id: "artisanat",     icon: "🏺", label: "Artisanat" },
//   { id: "mode",          icon: "👗", label: "Mode" },
//   { id: "agriculture",   icon: "🌿", label: "Agriculture" },
//   { id: "tourisme",      icon: "🏄", label: "Tourisme" },
//   { id: "boisson",       icon: "🍯", label: "Boisson" },
//   { id: "bien-être",     icon: "✨", label: "Bien-être" },
//   { id: "gastronomie",   icon: "🍽️", label: "Gastronomie" },
//   { id: "tech",          icon: "💡", label: "Tech & Digital" },
// ];

// // Keyword → sector scoring (client-side, instant)
// function scoreSectors(text: string): Array<{ sector: typeof ALL_SECTORS[0]; score: number; reason: string }> {
//   const t = text.toLowerCase();

//   const rules: Array<{ keywords: string[]; sectorId: string; reason: string }> = [
//     { keywords: ["argan","huile","sérum","crème","soin","cosmé","parfum","beauté","peau","cheveux","baume","rose","kérat"], sectorId: "cosmétique",    reason: "Produit de soin ou beauté détecté" },
//     { keywords: ["safran","miel","amlou","épice","confiture","huile olive","noix","fruit","terroir","artisan","gourmet","bio","natur"], sectorId: "épicerie fine", reason: "Produit alimentaire premium détecté" },
//     { keywords: ["zellige","poterie","tapis","bijou","argent","cuir","babouche","tissu","broderie","artisan","céramique","berbère"], sectorId: "artisanat",     reason: "Produit artisanal ou traditionnel" },
//     { keywords: ["vêtement","robe","caftan","mode","djellaba","textile","habit","style","look","collection"], sectorId: "mode",          reason: "Produit textile ou mode" },
//     { keywords: ["farm","ferme","olivie","arganier","culture","récolte","plantation","semence","agricol","cactus"], sectorId: "agriculture",   reason: "Activité agricole ou primaire" },
//     { keywords: ["surf","camp","hôte","riad","lodge","voyage","excursion","randonnée","taghazout","atlas","sahara","tourisme"], sectorId: "tourisme",      reason: "Service touristique ou hospitalité" },
//     { keywords: ["eau","café","thé","jus","limonade","boisson","soda","infusion","tisane"], sectorId: "boisson",       reason: "Boisson ou breuvage" },
//     { keywords: ["yoga","spa","massage","bien","hammam","détox","méditation","wellness","retraite"], sectorId: "bien-être",     reason: "Bien-être et relaxation" },
//     { keywords: ["restaurant","food","cuisine","chef","plat","gourmet","gastrono","traiteur"], sectorId: "gastronomie",   reason: "Restauration ou gastronomie" },
//     { keywords: ["app","digital","tech","startup","saas","platform","ia","ai","logiciel","site","web"], sectorId: "tech",          reason: "Produit ou service digital" },
//   ];

//   const scored = ALL_SECTORS.map((sector) => {
//     const rule = rules.find((r) => r.sectorId === sector.id);
//     if (!rule) return { sector, score: 0, reason: "" };
//     const hits = rule.keywords.filter((kw) => t.includes(kw)).length;
//     return { sector, score: hits, reason: hits > 0 ? rule.reason : "" };
//   });

//   return scored
//     .filter((s) => s.score > 0)
//     .sort((a, b) => b.score - a.score)
//     .slice(0, 4);
// }

// export default function Step1Brief() {
//   const {
//     briefText,
//     setBriefText,
//     selectedSector,
//     setSelectedSector,
//     customSectorLabel,
//     setCustomSectorLabel,
//     selectedKeywords,
//     toggleKeyword,
//     nextStep,
//     hasStarted,
//     setHasStarted,
//     isGuideEnabled,
//     setGuideEnabled,
//   } = useStudioStore();

//   useEffect(() => {
//     if (briefText || selectedSector) {
//       setHasStarted(true);
//     }
//   }, [briefText, selectedSector, setHasStarted]);

//   const [isRecording, setIsRecording] = useState(false);
//   const [isTranscribing, setIsTranscribing] = useState(false);
//   const [audioError, setAudioError] = useState<string | null>(null);
//   const [suggestions, setSuggestions] = useState<ReturnType<typeof scoreSectors>>([]);
//   const [showAllSectors, setShowAllSectors] = useState(false);
//   const [justSelected, setJustSelected] = useState<string | null>(null);

//   // AI CLASSIFICATION
//   const [isClassifying, setIsClassifying] = useState(false);
//   const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

//   const mediaRecorderRef = useRef<MediaRecorder | null>(null);
//   const chunksRef = useRef<Blob[]>([]);
//   const debounceRef = useRef<NodeJS.Timeout | null>(null);

//   // Debounced sector suggestion on text change
//   useEffect(() => {
//     if (debounceRef.current) clearTimeout(debounceRef.current);
//     if (briefText.length < 8) {
//       setSuggestions([]);
//       setAiSuggestion(null);
//       return;
//     }
//     debounceRef.current = setTimeout(() => {
//       const results = scoreSectors(briefText);
//       setSuggestions(results);
//       setAiSuggestion(null); // Clear AI suggestion when brief changes
//     }, 400);
//     return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
//   }, [briefText]);

//   const handleSelectSector = (sectorId: string) => {
//     // Clear custom sector when selecting from standard list
//     setCustomSectorLabel(null);
//     setSelectedSector(sectorId);
//     setJustSelected(sectorId);
//     setTimeout(() => setJustSelected(null), 800);
//   };

//   // AI-powered sector classification
//   const handleAIClassification = async () => {
//     if (!briefText || briefText.length < 15) {
//       alert("Écrivez au moins 15 caractères pour que l'IA puisse analyser votre brief");
//       return;
//     }

//     setIsClassifying(true);
//     setAiSuggestion(null);

//     try {
//       const res = await fetch("/api/classify-sector", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ brief: briefText })
//       });

//       if (!res.ok) throw new Error("Classification failed");

//       const data = await res.json();

//       if (data.sector) {
//         // Try to match with existing sectors
//         const match = ALL_SECTORS.find(s => 
//           s.label.toLowerCase().includes(data.sector.toLowerCase()) ||
//           s.id.toLowerCase().includes(data.sector.toLowerCase())
//         );

//         if (match) {
//           // Clear any custom sector
//           setCustomSectorLabel(null);
//           // Select matched sector
//           handleSelectSector(match.id);
//           setAiSuggestion(`✨ L'IA a analysé votre brief et recommande: ${match.label}`);
//         } else {
//           // AI suggests new category
//           const customLabel = data.suggestedCategory || data.sector;
//           const customId = `custom-${customLabel.toLowerCase().replace(/\s+/g, '-')}`;

//           // Clear standard sector selection & set custom
//           setSelectedSector(customId);
//           setCustomSectorLabel(customLabel);

//           setAiSuggestion(
//             `✨ L'IA a détecté un nouveau secteur: "${customLabel}"\n` +
//             `Raison: ${data.reasoning}\n\n` +
//             `✅ Secteur personnalisé sélectionné. Vous pouvez continuer.`
//           );
//         }
//       }
//     } catch (error) {
//       console.error("Classification error:", error);
//       setAiSuggestion("⚠ Erreur de connexion. Veuillez réessayer.");
//     } finally {
//       setIsClassifying(false);
//     }
//   };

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
//       mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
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
//       if (data.text) setBriefText((briefText ? briefText + " " : "") + data.text);
//       else setAudioError("Transcription échouée. Réessayez.");
//     } catch {
//       setAudioError("Erreur de connexion. Réessayez.");
//     } finally {
//       setIsTranscribing(false);
//     }
//   };

//   const quickExamples = [
//     "🫙 Huile d'argan bio Taroudant",
//     "🏄 Surf Camp Taghazout",
//     "🍯 Miel du Souss",
//   ];

//   const popularKeywords = ["argan","huile","bio","safran","miel","argent","tapis","laine","terroir"];

//   const selectedSectorObj = ALL_SECTORS.find((s) => s.id === selectedSector);

//   return (
//     <>
//       <AnimatePresence>
//         {!hasStarted && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.6 }}
//             className="fixed inset-0 -z-10 bg-[#0a0a0a]"
//           />
//         )}
//       </AnimatePresence>

//       <AnimatePresence mode="wait">
//         {!hasStarted ? (
//           <div className="w-full min-h-screen flex flex-col justify-between items-center bg-[#0a0a0a] text-white relative overflow-hidden z-10 font-sans">
//             {/* Animated Mesh / Glow Smoke waves in Background */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
//               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0a0a0a_95%)] z-10" />

//               <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 1440 900" preserveAspectRatio="none">
//                 <defs>
//                   <linearGradient id="smoke-orange-1" x1="0%" y1="0%" x2="100%" y2="100%">
//                     <stop offset="0%" stopColor="#e8510a" stopOpacity="0.25" />
//                     <stop offset="40%" stopColor="#ea6007" stopOpacity="0.12" />
//                     <stop offset="70%" stopColor="#e8510a" stopOpacity="0.05" />
//                     <stop offset="100%" stopColor="#000000" stopOpacity="0" />
//                   </linearGradient>
//                   <linearGradient id="smoke-orange-2" x1="100%" y1="0%" x2="0%" y2="100%">
//                     <stop offset="0%" stopColor="#ea6007" stopOpacity="0.2" />
//                     <stop offset="50%" stopColor="#e8510a" stopOpacity="0.1" />
//                     <stop offset="100%" stopColor="#000000" stopOpacity="0" />
//                   </linearGradient>
//                   <filter id="heavy-blur" x="-20%" y="-20%" width="140%" height="140%">
//                     <feGaussianBlur stdDeviation="45" />
//                   </filter>
//                 </defs>

//                 {/* Smoke Wave 1 */}
//                 <motion.path
//                   d="M-100,200 C300,50 500,450 900,250 C1200,100 1500,400 1600,300"
//                   stroke="url(#smoke-orange-1)"
//                   strokeWidth="60"
//                   fill="none"
//                   filter="url(#heavy-blur)"
//                   animate={{
//                     d: [
//                       "M-100,200 C300,50 500,450 900,250 C1200,100 1500,400 1600,300",
//                       "M-100,250 C400,200 600,150 800,350 C1100,450 1300,200 1600,250",
//                       "M-100,150 C250,120 550,350 950,220 C1150,120 1450,450 1600,350",
//                       "M-100,200 C300,50 500,450 900,250 C1200,100 1500,400 1600,300"
//                     ]
//                   }}
//                   transition={{
//                     duration: 25,
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                 />

//                 {/* Smoke Wave 2 */}
//                 <motion.path
//                   d="M-100,450 C200,600 600,300 1000,550 C1300,700 1400,400 1600,450"
//                   stroke="url(#smoke-orange-2)"
//                   strokeWidth="80"
//                   fill="none"
//                   filter="url(#heavy-blur)"
//                   animate={{
//                     d: [
//                       "M-100,450 C200,600 600,300 1000,550 C1300,700 1400,400 1600,450",
//                       "M-100,500 C300,400 500,550 900,450 C1200,350 1500,500 1600,550",
//                       "M-100,400 C150,550 650,250 1050,500 C1250,650 1350,350 1600,400",
//                       "M-100,450 C200,600 600,300 1000,550 C1300,700 1400,400 1600,450"
//                     ]
//                   }}
//                   transition={{
//                     duration: 30,
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                 />

//                 {/* Smoke Wave 3 */}
//                 <motion.path
//                   d="M100,-100 C200,300 500,400 300,700 C200,900 600,1000 500,1100"
//                   stroke="url(#smoke-orange-1)"
//                   strokeWidth="50"
//                   fill="none"
//                   filter="url(#heavy-blur)"
//                   animate={{
//                     d: [
//                       "M100,-100 C200,300 500,400 300,700 C200,900 600,1000 500,1100",
//                       "M150,-100 C250,250 450,450 350,650 C250,850 550,1050 450,1100",
//                       "M50,-100 C150,350 550,350 250,750 C150,950 650,950 550,1100",
//                       "M100,-100 C200,300 500,400 300,700 C200,900 600,1000 500,1100"
//                     ]
//                   }}
//                   transition={{
//                     duration: 28,
//                     repeat: Infinity,
//                     ease: "easeInOut"
//                   }}
//                 />
//               </svg>
//             </div>

//             {/* Navbar (fully transparent with backdrop blur) */}
//             <nav className="w-full py-5 px-6 md:px-12 flex justify-between items-center bg-transparent backdrop-blur-md z-30 border-b border-white/5">
//               {/* Logo Left */}
//               <div className="flex items-center gap-2 cursor-pointer">
//                 <span className="text-xl text-[#e8510a]">✦</span>
//                 <span className="text-lg font-bold font-display tracking-tight text-white">Studio Créatif</span>
//               </div>

//               {/* Links Center */}
//               <div className="hidden md:flex items-center gap-8">
//                 <a href="#services" onClick={(e) => { e.preventDefault(); setHasStarted(true); }} className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors tracking-wide uppercase">Services</a>
//                 <a href="#projets" onClick={(e) => { e.preventDefault(); setHasStarted(true); }} className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors tracking-wide uppercase">Projets</a>
//                 <a href="#testimonials" onClick={(e) => { e.preventDefault(); setHasStarted(true); }} className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors tracking-wide uppercase">Témoignages</a>
//                 <a href="#contact" onClick={(e) => { e.preventDefault(); setHasStarted(true); }} className="text-xs font-semibold text-neutral-400 hover:text-white transition-colors tracking-wide uppercase">Contact</a>
//               </div>

//               {/* CTA Button Right + Guide Toggle */}
//               <div className="flex items-center gap-4">
//                 <button
//                   onClick={() => setGuideEnabled(!isGuideEnabled)}
//                   className="px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-all border duration-300 flex items-center gap-1.5"
//                   style={{
//                     borderColor: isGuideEnabled ? "#e8510a" : "rgba(255,255,255,0.1)",
//                     color: isGuideEnabled ? "#e8510a" : "rgba(255,255,255,0.8)",
//                     background: isGuideEnabled ? "rgba(232,81,10,0.1)" : "transparent",
//                   }}
//                 >
//                   <span className={`w-1.5 h-1.5 rounded-full ${isGuideEnabled ? "bg-[#e8510a] animate-pulse" : "bg-neutral-500"}`} />
//                   {isGuideEnabled ? "Guide activé" : "Utiliser le Guide"}
//                 </button>

//                 <button
//                   onClick={() => setHasStarted(true)}
//                   className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all border border-[#e8510a]/50 text-white bg-transparent hover:bg-[#e8510a]/10 hover:border-[#e8510a] hover:shadow-[0_0_20px_rgba(232,81,10,0.35)] duration-300"
//                 >
//                   Lancer le Kit
//                 </button>
//               </div>
//             </nav>

//             {/* Hero Main Content */}
//             <div className="flex-1 flex flex-col justify-center items-center px-4 max-w-4xl w-full mx-auto z-10 py-16">
//               {/* Small pill badge above headline */}
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1, duration: 0.6 }}
//                 className="mb-8"
//               >
//                 <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/95 border border-white/10 text-white shadow-lg backdrop-blur-sm">
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#e8510a] animate-pulse" />
//                   <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-neutral-300 uppercase">
//                     Crafting Unique Brand Identities
//                   </span>
//                 </span>
//               </motion.div>

//               {/* Headline */}
//               <motion.h1
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2, duration: 0.7 }}
//                 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-white font-display max-w-3xl text-center"
//                 style={{ textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}
//               >
//                 Branding that you need Indeed
//               </motion.h1>

//               {/* Subtitle */}
//               <motion.p
//                 initial={{ opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.3, duration: 0.6 }}
//                 className="text-xs md:text-sm font-normal max-w-xl mb-12 text-neutral-400 font-sans leading-relaxed text-center"
//               >
//                 Elevate your brand with custom identity and package design. Showcase your story through bold visuals and strategic design solutions.
//               </motion.p>

//               {/* One CTA Button */}
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4, duration: 0.6 }}
//                 className="flex justify-center"
//               >
//                 {/* Primary Orange */}
//                 <motion.button
//                   id="start-wizard-btn"
//                   onClick={() => setHasStarted(true)}
//                   whileHover={{ 
//                     scale: 1.03,
//                     boxShadow: "0 0 30px rgba(232, 81, 10, 0.4)",
//                   }}
//                   whileTap={{ scale: 0.98 }}
//                   className="px-8 py-4 rounded-full text-base font-bold text-white bg-[#e8510a] hover:bg-[#e8510a]/90 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
//                   style={{ fontFamily: "var(--font-ui)" }}
//                 >
//                   Get Started Now
//                 </motion.button>
//               </motion.div>
//             </div>

//             {/* Scroll Down Indicator */}
//             <div className="w-full pb-8 flex flex-col items-center gap-2.5 z-10">
//               <span className="text-[9px] font-mono tracking-[0.25em] text-neutral-500 uppercase">Scroll down</span>
//               <motion.div
//                 animate={{ y: [0, 8, 0] }}
//                 transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
//                 className="w-5 h-8 rounded-full border-2 border-neutral-700 flex justify-center p-1 cursor-pointer"
//                 onClick={() => setHasStarted(true)}
//               >
//                 <div className="w-1.5 h-1.5 rounded-full bg-[#e8510a]" />
//               </motion.div>
//               <span className="text-[9px] font-mono tracking-[0.25em] text-neutral-500 uppercase">to start generator</span>
//             </div>
//           </div>
//         ) : (
//           <motion.div
//             key="form"
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
//             className="flex flex-col gap-8 w-full max-w-2xl mx-auto py-10"
//           >
//             {/* Header */}
//             <div className="text-center">
//               <span className="inline-block text-xs font-mono uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
//                 style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}>
//                 Studio Créatif ✦ Souss-Massa
//               </span>
//               <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3"
//                 style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
//                 Décrivez votre produit.
//               </h1>
//               <p style={{ color: "var(--text-secondary)" }} className="text-lg">
//                 L'IA crée votre marque complète en 3 minutes
//               </p>
//             </div>

//             {/* Brief textarea + mic */}
//             <div>
//               <label className="block text-xs font-semibold uppercase tracking-widest mb-3"
//                 style={{ color: "var(--text-tertiary)" }}>
//                 Votre Brief
//               </label>
//               <div className="relative">
//                 <textarea
//                   id="brief-textarea"
//                   value={briefText}
//                   onChange={(e) => setBriefText(e.target.value)}
//                   placeholder="Ex: Je souhaite lancer une marque d'huile d'argan bio premium, pressée à froid à Taroudant..."
//                   rows={4}
//                   className="w-full p-5 pr-16 text-base outline-none transition-all duration-300 resize-none"
//                   style={{
//                     background: "var(--bg-elevated)",
//                     border: "2px solid var(--border-default)",
//                     borderRadius: "20px",
//                     color: "var(--text-primary)",
//                     fontFamily: "var(--font-ui)",
//                   }}
//                   onFocus={(e) => {
//                     e.currentTarget.style.borderColor = "var(--brand)";
//                     e.currentTarget.style.boxShadow = "var(--shadow-glow)";
//                   }}
//                   onBlur={(e) => {
//                     e.currentTarget.style.borderColor = "var(--border-default)";
//                     e.currentTarget.style.boxShadow = "none";
//                   }}
//                 />
//                 <button onClick={isRecording ? stopRecording : startRecording}
//                   disabled={isTranscribing}
//                   className="absolute bottom-4 right-4 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
//                   style={{
//                     background: isRecording ? "#EF4444" : "var(--bg-surface)",
//                     border: isRecording ? "2px solid #EF4444" : "2px solid var(--border-default)",
//                     color: isRecording ? "#fff" : "var(--text-secondary)",
//                     transform: isRecording ? "scale(1.1)" : "scale(1)",
//                     boxShadow: isRecording ? "0 0 16px rgba(239,68,68,0.4)" : "none",
//                   }}>
//                   {isTranscribing ? <Loader2 size={18} className="animate-spin" /> :
//                    isRecording ? <MicOff size={18} /> : <Mic size={18} />}
//                 </button>
//               </div>

//               {isRecording && (
//                 <p className="text-xs mt-2 flex items-center gap-1.5" style={{ color: "#EF4444" }}>
//                   <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
//                   Enregistrement en cours... Cliquez à nouveau pour arrêter
//                 </p>
//               )}
//               {isTranscribing && <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>Transcription...</p>}
//               {audioError && <p className="text-xs mt-2" style={{ color: "#EF4444" }}>⚠ {audioError}</p>}

//               <div className="flex justify-between mt-2">
//                 <div id="quick-examples-container" className="flex gap-2 flex-wrap">
//                   {quickExamples.map((ex) => (
//                     <button key={ex} onClick={() => setBriefText(ex.replace(/^[^\s]+ /, ""))}
//                       className="text-xs px-3 py-1 rounded-full transition-all"
//                       style={{ background: "var(--bg-surface)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
//                       {ex}
//                     </button>
//                   ))}
//                 </div>
//                 <span className="text-xs font-mono self-end" style={{ color: "var(--text-tertiary)" }}>
//                   {briefText.length} car.
//                 </span>
//               </div>
//             </div>

//             {/* ── SECTOR SELECTOR ── */}
//             <div id="sector-section-container">
//               <div className="flex items-center justify-between mb-3">
//                 <label className="text-xs font-semibold uppercase tracking-widest"
//                   style={{ color: "var(--text-tertiary)" }}>
//                   Secteur d'activité
//                 </label>
//                 {(selectedSectorObj || customSectorLabel) && (
//                   <motion.span
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     className="text-xs px-3 py-1 rounded-full font-medium"
//                     style={{ background: "var(--brand-subtle)", color: "var(--brand)", border: "1px solid var(--brand)" }}>
//                     {selectedSectorObj ? (
//                       <>{selectedSectorObj.icon} {selectedSectorObj.label} ✓</>
//                     ) : (
//                       <>🧠 {customSectorLabel} ✓</>
//                     )}
//                   </motion.span>
//                 )}
//               </div>

//               <AnimatePresence mode="wait">
//                 {/* KEYWORD SUGGESTIONS (instant) */}
//                 {suggestions.length > 0 && !showAllSectors ? (
//                   <motion.div
//                     key="suggestions"
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -8 }}
//                     transition={{ duration: 0.35 }}
//                   >
//                     <div className="flex items-center gap-2 mb-3">
//                       <motion.div
//                         animate={{ rotate: [0, 20, -20, 0] }}
//                         transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}>
//                         <Sparkles size={13} style={{ color: "var(--brand)" }} />
//                       </motion.div>
//                       <span className="text-xs font-medium" style={{ color: "var(--brand)" }}>
//                         Secteurs suggérés pour votre brief
//                       </span>
//                     </div>

//                     {/* Suggestion cards */}
//                     <div className="grid grid-cols-2 gap-3">
//                       {suggestions.map((s, i) => {
//                         const isSelected = selectedSector === s.sector.id && !customSectorLabel;
//                         const isJust = justSelected === s.sector.id;
//                         return (
//                           <motion.button
//                             key={s.sector.id}
//                             onClick={() => handleSelectSector(s.sector.id)}
//                             initial={{ opacity: 0, y: 16 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ delay: i * 0.07, duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
//                             whileHover={{ y: -3, transition: { type: "spring", stiffness: 300, damping: 20 } }}
//                             whileTap={{ scale: 0.97 }}
//                             className="relative text-left p-4 rounded-2xl transition-all duration-200 overflow-hidden"
//                             style={{
//                               background: isSelected ? "var(--brand-subtle)" : "var(--bg-elevated)",
//                               border: `2px solid ${isSelected ? "var(--brand)" : "var(--border-subtle)"}`,
//                               boxShadow: isSelected ? "var(--shadow-glow)" : "var(--shadow-sm)",
//                             }}
//                           >
//                             <AnimatePresence>
//                               {isSelected && (
//                                 <motion.div
//                                   initial={{ scale: 0 }}
//                                   animate={{ scale: 1 }}
//                                   exit={{ scale: 0 }}
//                                   className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
//                                   style={{ background: "var(--brand)" }}>
//                                   <span className="text-white text-[10px]">✓</span>
//                                 </motion.div>
//                               )}
//                             </AnimatePresence>

//                             <AnimatePresence>
//                               {isJust && (
//                                 <motion.div
//                                   className="absolute inset-0 pointer-events-none"
//                                   initial={{ opacity: 1 }}
//                                   animate={{ opacity: 0 }}
//                                   exit={{ opacity: 0 }}
//                                   transition={{ duration: 0.6 }}
//                                   style={{ background: "var(--brand)", borderRadius: "inherit" }}
//                                 />
//                               )}
//                             </AnimatePresence>

//                             <div className="flex items-start gap-3">
//                               <span className="text-2xl">{s.sector.icon}</span>
//                               <div>
//                                 <p className="text-sm font-semibold"
//                                   style={{ color: isSelected ? "var(--brand)" : "var(--text-primary)" }}>
//                                   {s.sector.label}
//                                 </p>
//                                 <p className="text-[11px] mt-0.5 leading-snug"
//                                   style={{ color: "var(--text-tertiary)" }}>
//                                   {s.reason}
//                                 </p>
//                               </div>
//                             </div>

//                             <div className="flex gap-1 mt-3">
//                               {Array.from({ length: Math.min(s.score, 5) }).map((_, j) => (
//                                 <motion.div key={j}
//                                   initial={{ scale: 0 }} animate={{ scale: 1 }}
//                                   transition={{ delay: i * 0.07 + j * 0.05, type: "spring" }}
//                                   className="w-1.5 h-1.5 rounded-full"
//                                   style={{ background: isSelected ? "var(--brand)" : "var(--border-strong)" }} />
//                               ))}
//                             </div>
//                           </motion.button>
//                         );
//                       })}
//                     </div>

//                     <button
//                       onClick={() => setShowAllSectors(true)}
//                       className="mt-3 text-xs flex items-center gap-1 transition-colors"
//                       style={{ color: "var(--text-tertiary)" }}
//                       onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brand)")}
//                       onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
//                     >
//                       Voir tous les secteurs →
//                     </button>
//                   </motion.div>

//                 ) : (
//                   /* ALL SECTORS GRID */
//                   <motion.div
//                     key="all"
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     {briefText.length < 8 && (
//                       <p className="text-xs mb-3 flex items-center gap-1.5"
//                         style={{ color: "var(--text-tertiary)" }}>
//                         <Sparkles size={11} style={{ color: "var(--brand)" }} />
//                         Commencez à décrire votre produit pour des suggestions personnalisées
//                       </p>
//                     )}
//                     {showAllSectors && (
//                       <button onClick={() => setShowAllSectors(false)}
//                         className="text-xs mb-3 flex items-center gap-1"
//                         style={{ color: "var(--brand)" }}>
//                         ← Retour aux suggestions
//                       </button>
//                     )}
//                     <div className="flex flex-wrap gap-2">
//                       {ALL_SECTORS.map((sec) => {
//                         const isSelected = selectedSector === sec.id && !customSectorLabel;
//                         return (
//                           <motion.button
//                             key={sec.id}
//                             onClick={() => handleSelectSector(sec.id)}
//                             whileHover={{ scale: 1.05 }}
//                             whileTap={{ scale: 0.97 }}
//                             className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
//                             style={{
//                               background: isSelected ? "var(--brand)" : "var(--bg-surface)",
//                               color: isSelected ? "#fff" : "var(--text-primary)",
//                               border: isSelected ? "1.5px solid var(--brand)" : "1.5px solid var(--border-default)",
//                               boxShadow: isSelected ? "var(--shadow-glow)" : "none",
//                             }}>
//                             <span>{sec.icon}</span>
//                             {sec.label}
//                           </motion.button>
//                         );
//                       })}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* ONE SIMPLE AI BUTTON — Always visible when brief has text */}
//               {briefText.length >= 15 && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="mt-4"
//                 >
//                   <button
//                     onClick={handleAIClassification}
//                     disabled={isClassifying}
//                     className="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
//                     style={{
//                       background: isClassifying ? "var(--bg-surface)" : "linear-gradient(135deg, var(--brand) 0%, #8B5CF6 100%)",
//                       color: "#fff",
//                       border: "none",
//                       cursor: isClassifying ? "not-allowed" : "pointer",
//                       boxShadow: isClassifying ? "none" : "0 4px 12px rgba(139, 92, 246, 0.3)",
//                     }}
//                     onMouseEnter={(e) => {
//                       if (!isClassifying) {
//                         e.currentTarget.style.transform = "translateY(-2px)";
//                         e.currentTarget.style.boxShadow = "0 6px 20px rgba(139, 92, 246, 0.4)";
//                       }
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.transform = "translateY(0)";
//                       e.currentTarget.style.boxShadow = isClassifying ? "none" : "0 4px 12px rgba(139, 92, 246, 0.3)";
//                     }}
//                   >
//                     {isClassifying ? (
//                       <>
//                         <Loader2 size={16} className="animate-spin" />
//                         L'IA analyse votre brief...
//                       </>
//                     ) : (
//                       <>
//                         <Sparkles size={16} />
//                         {suggestions.length > 0 
//                           ? "Pas satisfait ? Laissez l'IA analyser" 
//                           : "Laissez l'IA analyser votre brief"}
//                       </>
//                     )}
//                   </button>

//                   {/* AI Result */}
//                   {aiSuggestion && (
//                     <motion.div
//                       initial={{ opacity: 0, height: 0 }}
//                       animate={{ opacity: 1, height: "auto" }}
//                       className="mt-3 text-xs p-4 rounded-xl whitespace-pre-line"
//                       style={{
//                         background: "linear-gradient(135deg, var(--brand-subtle) 0%, rgba(139, 92, 246, 0.1) 100%)",
//                         color: "var(--text-primary)",
//                         border: "1.5px solid var(--brand)",
//                         boxShadow: "var(--shadow-sm)",
//                       }}
//                     >
//                       {aiSuggestion}
//                     </motion.div>
//                   )}
//                 </motion.div>
//               )}
//             </div>

//             {/* Keywords */}
//             <div id="keywords-container">
//               <label className="block text-xs font-semibold uppercase tracking-widest mb-3"
//                 style={{ color: "var(--text-tertiary)" }}>
//                 Mots-clés suggérés
//               </label>
//               <div className="flex flex-wrap gap-2">
//                 {popularKeywords.map((kw) => {
//                   const isSelected = selectedKeywords.includes(kw);
//                   return (
//                     <button key={kw} onClick={() => toggleKeyword(kw)}
//                       className="px-3 py-1.5 rounded-full text-sm transition-all duration-200"
//                       style={{
//                         background: isSelected ? "var(--brand-subtle)" : "var(--bg-surface)",
//                         border: isSelected ? "1.5px solid var(--brand)" : "1.5px solid var(--border-default)",
//                         color: isSelected ? "var(--brand)" : "var(--text-secondary)",
//                         fontWeight: isSelected ? "600" : "400",
//                       }}>
//                       #{kw}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* CTA */}
//             <div className="flex justify-end">
//               <button id="generate-brand-btn" onClick={handleNext} disabled={!selectedSector}
//                 className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
//                 style={{
//                   background: selectedSector ? "var(--brand)" : "var(--border-default)",
//                   color: selectedSector ? "#fff" : "var(--text-tertiary)",
//                   cursor: selectedSector ? "pointer" : "not-allowed",
//                   fontFamily: "var(--font-ui)",
//                 }}
//                 onMouseEnter={(e) => {
//                   if (selectedSector) {
//                     e.currentTarget.style.transform = "scale(1.03)";
//                     e.currentTarget.style.boxShadow = "var(--shadow-glow)";
//                   }
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = "scale(1)";
//                   e.currentTarget.style.boxShadow = "none";
//                 }}>
//                 Générer ma marque →
//               </button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }







"use client";
import { useStudioStore } from "../../store/useStudioStore";
import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Loader2, Sparkles } from "lucide-react";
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
    { keywords: ["argan", "huile", "sérum", "crème", "soin", "cosmé", "parfum", "beauté", "peau", "cheveux", "baume", "rose", "kérat"], sectorId: "cosmétique", reason: "Produit de soin ou beauté détecté" },
    { keywords: ["safran", "miel", "amlou", "épice", "confiture", "huile olive", "noix", "fruit", "terroir", "artisan", "gourmet", "bio", "natur"], sectorId: "épicerie fine", reason: "Produit alimentaire premium détecté" },
    { keywords: ["zellige", "poterie", "tapis", "bijou", "argent", "cuir", "babouche", "tissu", "broderie", "artisan", "céramique", "berbère"], sectorId: "artisanat", reason: "Produit artisanal ou traditionnel" },
    { keywords: ["vêtement", "robe", "caftan", "mode", "djellaba", "textile", "habit", "style", "look", "collection"], sectorId: "mode", reason: "Produit textile ou mode" },
    { keywords: ["farm", "ferme", "olivie", "arganier", "culture", "récolte", "plantation", "semence", "agricol", "cactus"], sectorId: "agriculture", reason: "Activité agricole ou primaire" },
    { keywords: ["surf", "camp", "hôte", "riad", "lodge", "voyage", "excursion", "randonnée", "taghazout", "atlas", "sahara", "tourisme"], sectorId: "tourisme", reason: "Service touristique ou hospitalité" },
    { keywords: ["eau", "café", "thé", "jus", "limonade", "boisson", "soda", "infusion", "tisane"], sectorId: "boisson", reason: "Boisson ou breuvage" },
    { keywords: ["yoga", "spa", "massage", "bien", "hammam", "détox", "méditation", "wellness", "retraite"], sectorId: "bien-être", reason: "Bien-être et relaxation" },
    { keywords: ["restaurant", "food", "cuisine", "chef", "plat", "gourmet", "gastrono", "traiteur"], sectorId: "gastronomie", reason: "Restauration ou gastronomie" },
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
      {/* Canvas-based animated smoke */}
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

    // Smoke particles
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
        // Update
        p.x += p.vx + Math.sin(time + p.angle) * 0.5;
        p.y += p.vy + Math.cos(time * 0.7 + p.angle) * 0.4;
        p.angle += p.angleSpeed;

        // Wrap around edges
        if (p.x < -p.size) p.x = canvas.width + p.size;
        if (p.x > canvas.width + p.size) p.x = -p.size;
        if (p.y < -p.size) p.y = canvas.height + p.size;
        if (p.y > canvas.height + p.size) p.y = -p.size;

        // Draw elongated smoke puff
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, `rgba(200, 200, 200, ${p.opacity})`);
        grad.addColorStop(0.4, `rgba(160, 160, 160, ${p.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(100, 100, 100, 0)`);

        ctx.scale(1, 0.45); // elongate horizontally like smoke wisps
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
          setAiSuggestion(`✨ L'IA a analysé votre brief et recommande: ${match.label}`);
        } else {
          const customLabel = data.suggestedCategory || data.sector;
          const customId = `custom-${customLabel.toLowerCase().replace(/\s+/g, '-')}`;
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
            className="fixed inset-0 -z-10 bg-[#0a0a0a]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <div className="w-full min-h-screen flex flex-col justify-between items-center bg-[#0a0a0a] text-white relative overflow-hidden z-10 font-sans">

            {/* CANVAS SMOKE BACKGROUND */}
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

            {/* Hero */}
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
                className="text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight mb-8 leading-[1.15] text-white font-display max-w-2xl text-center"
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
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 w-full max-w-2xl mx-auto py-10"
          >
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

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--text-tertiary)" }}>
                Votre Brief
              </label>
              <div className="relative">
                <textarea
                  id="brief-textarea"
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
                <button
                  onClick={isRecording ? stopRecording : startRecording}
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
                <div id="quick-examples-container" className="flex gap-2 flex-wrap">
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

            <div id="sector-section-container">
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
                    >
                      Voir tous les secteurs →
                    </button>
                  </motion.div>
                ) : (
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

              {briefText.length >= 15 && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                  <button
                    onClick={handleAIClassification}
                    disabled={isClassifying}
                    className="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                    style={{
                      background: isClassifying ? "var(--bg-surface)" : "linear-gradient(135deg, var(--brand) 0%, #8B5CF6 100%)",
                      color: "#fff",
                      border: "none",
                      cursor: isClassifying ? "not-allowed" : "pointer",
                    }}
                  >
                    {isClassifying ? (
                      <><Loader2 size={16} className="animate-spin" /> L'IA analyse votre brief...</>
                    ) : (
                      <><Sparkles size={16} /> {suggestions.length > 0 ? "Pas satisfait ? Laissez l'IA analyser" : "Laissez l'IA analyser votre brief"}</>
                    )}
                  </button>
                  {aiSuggestion && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 text-xs p-4 rounded-xl whitespace-pre-line"
                      style={{
                        background: "linear-gradient(135deg, var(--brand-subtle) 0%, rgba(139, 92, 246, 0.1) 100%)",
                        color: "var(--text-primary)",
                        border: "1.5px solid var(--brand)",
                      }}
                    >
                      {aiSuggestion}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            <div id="keywords-container">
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

            <div className="flex justify-end">
              <button id="generate-brand-btn" onClick={handleNext} disabled={!selectedSector}
                className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200"
                style={{
                  background: selectedSector ? "var(--brand)" : "var(--border-default)",
                  color: selectedSector ? "#fff" : "var(--text-tertiary)",
                  cursor: selectedSector ? "pointer" : "not-allowed",
                  fontFamily: "var(--font-ui)",
                }}
              >
                Générer ma marque →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}