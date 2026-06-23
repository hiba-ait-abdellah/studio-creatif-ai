


// "use client";

// import { useEffect, useState, useRef } from "react";
// import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
// import { useStudioStore } from "../../store/useStudioStore";
// import { generateBrandPDF } from "../../lib/pdfGenerator";
// import { QRCodeSVG } from "qrcode.react";
// import { Download, RotateCcw, ArrowLeft, Check } from "lucide-react";

// // ─── Floating Phone Preview ───────────────────────────────────────────────────
// function FloatingPhone({ brand }: { brand: any }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const rotateX = useSpring(useTransform(mouseY, [-200, 200], [8, -8]), { stiffness: 150, damping: 25 });
//   const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-8, 8]), { stiffness: 150, damping: 25 });

//   const brandName = brand.brandName || brand.id?.replace(/-/g, " ") || "Brand";
//   const primary = brand.brandDNA?.palette?.[0]?.hex || "#F97316";
//   const secondary = brand.brandDNA?.palette?.[1]?.hex || "#D4A017";
//   const palette = brand.brandDNA?.palette || [];

//   return (
//     <motion.div
//       ref={ref}
//       className="relative mx-auto"
//       style={{ perspective: 1200, rotateX, rotateY, transformStyle: "preserve-3d" }}
//       initial={{ y: 80, opacity: 0, rotateY: -20 }}
//       animate={{ y: 0, opacity: 1, rotateY: 0 }}
//       transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
//       onMouseMove={(e) => {
//         const rect = ref.current?.getBoundingClientRect();
//         if (!rect) return;
//         mouseX.set(e.clientX - rect.left - rect.width / 2);
//         mouseY.set(e.clientY - rect.top - rect.height / 2);
//       }}
//       onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
//     >
//       {/* Continuous float animation */}
//       <motion.div
//         animate={{ y: [0, -12, 0] }}
//         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//       >
//         {/* Glow */}
//         <div className="absolute inset-0 rounded-[48px] blur-[60px] opacity-30 pointer-events-none"
//           style={{ background: `linear-gradient(135deg, ${primary}88, ${secondary}44)`, transform: "scale(0.9)" }} />

//         {/* Phone frame */}
//         <div className="relative w-[280px] rounded-[48px] overflow-hidden"
//           style={{
//             height: "560px",
//             background: "linear-gradient(160deg, #1e1e1e 0%, #0a0a0a 100%)",
//             boxShadow: `0 0 0 1.5px #2a2a2a, 0 50px 100px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.07), 0 0 80px ${primary}22`,
//           }}>

//           {/* Dynamic island */}
//           <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30">
//             <div className="w-[90px] h-[30px] bg-black rounded-full flex items-center justify-center gap-3">
//               <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
//               <div className="w-2.5 h-2.5 rounded-full bg-[#111]" />
//             </div>
//           </div>

//           {/* Content */}
//           <div className="absolute inset-0 flex flex-col">
//             {/* Header gradient */}
//             <div className="h-32 relative flex-shrink-0"
//               style={{ background: `linear-gradient(160deg, ${primary}44 0%, ${secondary}22 100%)` }}>
//               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
//               <div className="absolute bottom-4 left-5">
//                 <p className="text-[8px] font-mono uppercase tracking-[0.2em] text-white/40">STUDIO CRÉATIF</p>
//                 <p className="text-xl font-bold text-white mt-0.5">{brandName}</p>
//                 <p className="text-[9px] text-white/40 mt-0.5">v1.0 · High Quality Export</p>
//               </div>
//             </div>

//             {/* Body */}
//             <div className="flex-1 px-4 py-4 flex flex-col gap-3 bg-[#0e0e0e]">

//               {/* Color system */}
//               <div className="rounded-xl p-3" style={{ background: "#1a1a1a" }}>
//                 <p className="text-[8px] font-mono uppercase tracking-widest text-white/30 mb-2">COLOR SYSTEM</p>
//                 <div className="flex gap-2">
//                   {palette.slice(0, 4).map((c: any, i: number) => (
//                     <div key={i} className="flex flex-col items-center gap-1">
//                       <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: c.hex }} />
//                       <span className="text-[7px] text-white/30">{c.name?.split(" ")[0]}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Brand name display */}
//               <div className="rounded-xl p-4 flex items-center gap-3"
//                 style={{ background: "#1a1a1a" }}>
//                 <div className="w-6 h-6 rounded" style={{ background: primary }} />
//                 <span className="text-xl font-bold text-white" style={{ fontFamily: "serif" }}>
//                   {brandName.split(" ")[0]}.
//                 </span>
//               </div>

//               {/* Typography */}
//               <div className="rounded-xl p-3" style={{ background: "#1a1a1a" }}>
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <p className="text-[8px] font-mono uppercase tracking-widest text-white/30 mb-1">PRIMARY TYPEFACE</p>
//                     <p className="text-3xl text-white/80">Aa</p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-[8px] text-white/30">DM Sans</p>
//                     <p className="text-[8px] text-white/20">Light · 300</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Brand statement */}
//               <div className="rounded-xl p-4 relative overflow-hidden flex-1"
//                 style={{ background: `linear-gradient(135deg, ${primary}22 0%, ${secondary}11 100%)` }}>
//                 <div className="absolute top-3 right-3 w-8 h-8 rounded-full"
//                   style={{ background: primary + "44" }} />
//                 <p className="text-[8px] font-mono uppercase tracking-widest mb-2"
//                   style={{ color: primary }}>BRAND STATEMENT</p>
//                 <p className="text-sm text-white/80 leading-snug" style={{ fontFamily: "serif" }}>
//                   {brand.brandDNA?.slogans?.[0] || brand.tagline || ""}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// // ─── Main Component ───────────────────────────────────────────────────────────
// export default function Step6Export() {
//   const { generatedBrand, prevStep, resetAll } = useStudioStore();
//   const [shareUrl, setShareUrl] = useState<string>("");
//   const [ready, setReady] = useState(false);
//   const [isExporting, setIsExporting] = useState(false);
//   const [downloaded, setDownloaded] = useState(false);
//   const [registering, setRegistering] = useState(true);

//   useEffect(() => {
//     if (!generatedBrand) return;

//     // Register brand data so QR scan works
//     const register = async () => {
//       try {
//         const res = await fetch("/api/export", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             brandId: generatedBrand.id,
//             brandName: (generatedBrand as any).brandName || generatedBrand.id,
//             data: generatedBrand,
//           }),
//         });
//         const json = await res.json();
//         if (json.shareUrl) setShareUrl(json.shareUrl);
//       } catch {
//         // fallback URL
//         setShareUrl(`${window.location.origin}/share/${generatedBrand.id}`);
//       } finally {
//         setRegistering(false);
//       }
//     };

//     register();
//     const t = setTimeout(() => setReady(true), 1200);
//     return () => clearTimeout(t);
//   }, [generatedBrand]);

//   const handleDownloadPDF = async () => {
//     if (!generatedBrand) return;
//     setIsExporting(true);
//     try {
//       const blob = await generateBrandPDF(generatedBrand);
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `brandkit-${(generatedBrand as any).brandName || generatedBrand.id}.pdf`;
//       a.click();
//       URL.revokeObjectURL(url);
//       setDownloaded(true);
//       setTimeout(() => setDownloaded(false), 3000);
//     } catch (e) {
//       console.error("PDF error:", e);
//       alert("Erreur lors de la génération du PDF.");
//     } finally {
//       setIsExporting(false);
//     }
//   };

//   if (!generatedBrand) {
//     return (
//       <div className="flex flex-col items-center justify-center py-20 text-center">
//         <p style={{ color: "var(--text-secondary)" }}>Aucune marque générée.</p>
//         <button onClick={prevStep} className="mt-4 px-6 py-2 rounded-full border"
//           style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>
//           Retour
//         </button>
//       </div>
//     );
//   }

//   const brandName = (generatedBrand as any).brandName || generatedBrand.id?.replace(/-/g, " ") || "Brand";
//   const primary = generatedBrand.brandDNA?.palette?.[0]?.hex || "#F97316";

//   return (
//     <div className="relative min-h-screen w-full overflow-hidden"
//       style={{ background: "var(--bg-base)" }}>

//       {/* Ambient glow blobs */}
//       <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
//         style={{ background: primary, transform: "translate(-30%, -30%)" }} />
//       <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[100px] opacity-8 pointer-events-none"
//         style={{ background: primary, transform: "translate(30%, 30%)" }} />

//       {/* Top bar */}
//       <div className="relative z-10 flex justify-between items-center px-8 md:px-12 py-5"
//         style={{ borderBottom: "1px solid var(--border-subtle)" }}>
//         <div className="flex items-center gap-3">
//           <AnimatePresence>
//             {ready && (
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.5 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
//                 style={{ background: "#22C55E18", color: "#22C55E", border: "1px solid #22C55E30" }}
//               >
//                 <Check size={11} />
//                 Your Brand Kit is ready
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Step indicator */}
//         <div className="flex items-center gap-3">
//           <div className="flex gap-1">
//             {[1,2,3,4,5,6].map((s) => (
//               <div key={s} className="rounded-full"
//                 style={{
//                   width: s === 6 ? "20px" : "6px",
//                   height: "6px",
//                   background: s === 6 ? primary : s < 6 ? primary + "60" : "var(--border-default)",
//                   transition: "all 0.3s",
//                 }} />
//             ))}
//           </div>
//           <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
//             STEP 06 / TAKE-AWAY
//           </span>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="relative z-10 grid lg:grid-cols-2 gap-12 md:gap-16 px-8 md:px-12 py-10 items-center min-h-[calc(100vh-80px)]">

//         {/* LEFT */}
//         <motion.div
//           className="flex flex-col gap-8"
//           initial={{ opacity: 0, x: -40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//         >
//           {/* Title */}
//           <div>
//             <h1 className="font-light leading-tight"
//               style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--text-primary)", fontFamily: "var(--font-display, serif)" }}>
//               Your Brand Kit
//               <span className="block" style={{ color: "var(--text-tertiary)", fontWeight: 300 }}>
//                 is ready.
//               </span>
//             </h1>
//             <p className="mt-4 leading-relaxed max-w-md text-base"
//               style={{ color: "var(--text-secondary)" }}>
//               Scannez le QR code pour recevoir instantanément votre identité complète — slogans, palette, script et visuels.
//             </p>
//           </div>

//           {/* QR Code card */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//             className="inline-flex flex-col items-center gap-4 p-6 rounded-3xl w-fit"
//             style={{
//               background: "var(--bg-elevated)",
//               border: "1px solid var(--border-default)",
//               boxShadow: "var(--shadow-lg)",
//             }}
//           >
//             {registering ? (
//               <div className="w-32 h-32 flex items-center justify-center">
//                 <motion.div className="w-8 h-8 border-2 border-t-transparent rounded-full"
//                   style={{ borderColor: primary }}
//                   animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
//               </div>
//             ) : (
//               <div className="p-3 rounded-xl bg-white">
//                 <QRCodeSVG
//                   value={shareUrl || window.location.href}
//                   size={140}
//                   bgColor="#ffffff"
//                   fgColor="#0A0907"
//                   level="M"
//                 />
//               </div>
//             )}

//             <div className="text-center">
//               <p className="text-xs font-mono uppercase tracking-widest mb-1"
//                 style={{ color: "var(--text-tertiary)" }}>
//                 SCAN TO DOWNLOAD YOUR BRAND KIT
//               </p>
//               <p className="text-xs font-mono" style={{ color: primary }}>
//                 studiocréatif.co/kit/{" "}
//                 <span style={{ color: "var(--text-tertiary)" }}>
//                   {generatedBrand.id?.slice(0, 8)}
//                 </span>
//               </p>
//             </div>
//           </motion.div>

//           {/* Action buttons */}
//           <motion.div
//             className="flex flex-wrap gap-3"
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5 }}
//           >
//             <motion.button
//               onClick={handleDownloadPDF}
//               disabled={isExporting}
//               className="flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold"
//               style={{ background: downloaded ? "#22C55E" : primary, color: "#fff" }}
//               whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${primary}50` }}
//               whileTap={{ scale: 0.97 }}
//             >
//               {downloaded ? (
//                 <><Check size={16} /> Téléchargé !</>
//               ) : isExporting ? (
//                 <>
//                   <motion.div className="w-4 h-4 border-2 border-t-transparent rounded-full border-white"
//                     animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
//                   Génération...
//                 </>
//               ) : (
//                 <><Download size={16} /> Download PDF Kit</>
//               )}
//             </motion.button>

//             <button
//               onClick={prevStep}
//               className="flex items-center gap-2 px-5 py-3.5 rounded-full text-sm transition-all"
//               style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}
//             >
//               <ArrowLeft size={14} /> Retour
//             </button>

//             <button
//               onClick={resetAll}
//               className="flex items-center gap-2 px-5 py-3.5 rounded-full text-sm transition-all"
//               style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}
//             >
//               <RotateCcw size={14} /> Nouvelle marque
//             </button>
//           </motion.div>

//           {/* PDF info */}
//           <p className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
//             · 2 pages · Brand Identity System · High Quality Export
//           </p>
//         </motion.div>

//         {/* RIGHT — Floating Phone */}
//         <motion.div
//           className="flex justify-center items-center"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2, duration: 0.8 }}
//         >
//           <FloatingPhone brand={generatedBrand} />
//         </motion.div>
//       </div>

//       {/* Bottom identity strip */}
//       <motion.div
//         className="relative z-10 px-8 md:px-12 pb-6 flex items-center justify-between"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1 }}
//       >
//         <p className="text-[10px] font-mono uppercase tracking-widest"
//           style={{ color: "var(--text-tertiary)" }}>
//           · BRAND IDENTITY SYSTEM
//         </p>
//         <p className="text-[10px] font-mono uppercase tracking-widest"
//           style={{ color: "var(--text-tertiary)" }}>
//           STUDIO CRÉATIF — SOUSS-MASSA ©{new Date().getFullYear()}
//         </p>
//       </motion.div>
//     </div>
//   );
// }




"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useStudioStore } from "../../store/useStudioStore";
import { generateBrandPDF } from "../../lib/pdfGenerator";
import { QRCodeSVG } from "qrcode.react";
import { Download, RotateCcw, ArrowLeft, Check, X, Sparkles } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface BrandData {
  id?: string;
  brandName?: string;
  tagline?: string;
  location?: string;
  sector?: string;
  brandDNA?: {
    palette?: Array<{ hex: string; name: string }>;
    slogans?: string[];
    keywords?: string[];
    quote?: string;
    script?: Array<{ scene: string; voiceover?: string; shots?: string[] }>;
    statement?: string;
  };
}

// ─── Scene 1: Hero Title ──────────────────────────────────────────────────────
function Scene1Hero({ brand }: { brand: BrandData }) {
  const brandName = brand.brandName || brand.id?.replace(/-/g, " ") || "BRAND";
  const [word1, word2] = brandName.split(" ");
  const tagline = brand.tagline || brand.brandDNA?.slogans?.[0] || "Pureté du terroir";
  const location = brand.location || "Souss-Massa, Maroc";
  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#07060A" }}>

      {/* Ambient particles */}
      {[...Array(18)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            background: gold,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [0, -30 - Math.random() * 40],
            x: [0, (Math.random() - 0.5) * 20],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 55%, ${gold}12 0%, transparent 70%)`,
        }} />

      {/* Top label */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.5em" }}
        animate={{ opacity: 1, letterSpacing: "0.25em" }}
        transition={{ delay: 0.3, duration: 1 }}
        style={{ fontFamily: "serif", fontSize: 8, color: `${gold}99`, letterSpacing: "0.25em", marginBottom: 40 }}
      >
        — SOUSS-MASSA, MAROC —
      </motion.p>

      {/* Brand name stacked */}
      <div className="flex flex-col items-center" style={{ lineHeight: 0.9 }}>
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "serif",
            fontSize: 38,
            fontWeight: 700,
            color: "#F5EDD6",
            letterSpacing: "0.05em",
          }}
        >
          {word1 || brandName}
        </motion.p>
        {word2 && (
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "serif",
              fontSize: 38,
              fontWeight: 700,
              color: gold,
              letterSpacing: "0.05em",
            }}
          >
            {word2}
          </motion.p>
        )}
      </div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        style={{ width: 40, height: 1, background: `${gold}66`, margin: "20px 0" }}
      />

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        style={{
          fontFamily: "serif",
          fontStyle: "italic",
          fontSize: 13,
          color: "#F5EDD699",
          textAlign: "center",
          maxWidth: 180,
        }}
      >
        {tagline}
      </motion.p>

      {/* Bottom badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 32,
          border: `1px solid ${gold}33`,
          borderRadius: 20,
          padding: "5px 14px",
        }}
      >
        <p style={{ fontFamily: "monospace", fontSize: 7, color: `${gold}88`, letterSpacing: "0.2em" }}>
          MARQUE AGRICOLE PREMIUM
        </p>
      </motion.div>
    </div>
  );
}

// ─── Scene 2: Storytelling Quote ─────────────────────────────────────────────
function Scene2Quote({ brand }: { brand: BrandData }) {
  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";
  const quote = brand.brandDNA?.quote ||
    "Sous le soleil doré du Maroc, les champs d'argan s'étendent à perte de vue.";
  const brandName = brand.brandName || "BRAND";
  const location = brand.location || "Souss-Massa, 2025";

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#08070B" }}>

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="absolute flex items-center gap-2"
        style={{ top: 56, left: 20, right: 20 }}
      >
        <p style={{ fontFamily: "monospace", fontSize: 8, color: `${gold}cc`, letterSpacing: "0.2em" }}>
          LE TERROIR
        </p>
        <div style={{ flex: 1, height: 1, background: `${gold}44` }} />
        <p style={{ fontFamily: "monospace", fontSize: 8, color: `${gold}66` }}>02</p>
      </motion.div>

      {/* Photo placeholder with golden overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          top: 80,
          left: 20,
          right: 20,
          height: 200,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {/* Simulated landscape */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, #1a1208 0%, #2a1f08 40%, ${gold}22 60%, #0a0806 100%)`,
        }} />
        {/* Sun orb */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            bottom: 60,
            left: "50%",
            transform: "translateX(-50%)",
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${gold}ff 30%, ${gold}66 60%, transparent 80%)`,
          }}
        />
        {/* Horizon line */}
        <div style={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${gold}55, transparent)`,
        }} />
        {/* Ground texture */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: `linear-gradient(180deg, transparent, #2a1a0888)`,
        }} />
        {/* Label */}
        <div style={{ position: "absolute", bottom: 10, left: 14 }}>
          <p style={{ fontFamily: "monospace", fontSize: 7, color: `${gold}aa`, letterSpacing: "0.15em" }}>
            — {location.toUpperCase()}
          </p>
        </div>
      </motion.div>

      {/* Quote card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          top: 296,
          left: 20,
          right: 20,
          background: "#111009",
          borderRadius: 16,
          padding: "16px 16px 16px 20px",
          borderLeft: `3px solid ${gold}88`,
        }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            fontFamily: "serif",
            fontSize: 14,
            fontWeight: 500,
            color: "#F0E8D0",
            lineHeight: 1.55,
          }}
        >
          "{quote}"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{
            fontFamily: "monospace",
            fontSize: 8,
            color: `${gold}99`,
            marginTop: 10,
            letterSpacing: "0.15em",
          }}
        >
          — {brandName.toUpperCase()}
        </motion.p>
      </motion.div>

      {/* Golden light leak */}
      <div style={{
        position: "absolute",
        top: 140,
        right: -20,
        width: 80,
        height: 200,
        background: `radial-gradient(ellipse at center, ${gold}15, transparent 70%)`,
        pointerEvents: "none",
      }} />
    </div>
  );
}

// ─── Scene 3: Brand DNA Orbit ─────────────────────────────────────────────────
function Scene3DNA({ brand }: { brand: BrandData }) {
  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";
  const brandName = brand.brandName || "BRAND";
  const [word1, word2] = brandName.split(" ");
  const defaultKeywords = ["Authentique", "Naturel", "Pur", "Terroir", "Marocain", "Premium", "Organique"];
  const keywords = brand.brandDNA?.keywords?.slice(0, 7) || defaultKeywords;

  const orbitPositions = keywords.map((_, i) => {
    const angle = (i / keywords.length) * Math.PI * 2 - Math.PI / 2;
    const r1 = 95;
    const r2 = 65;
    const radius = i % 2 === 0 ? r1 : r2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      delay: i * 0.12,
    };
  });

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-start overflow-hidden"
      style={{ background: "#07060A" }}>

      {/* Top label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          fontFamily: "monospace",
          fontSize: 8,
          color: `${gold}88`,
          letterSpacing: "0.2em",
          marginTop: 60,
          marginBottom: 0,
        }}
      >
        — ADN DE MARQUE
      </motion.p>

      {/* Orbit container */}
      <div style={{ position: "relative", width: 240, height: 280, marginTop: 10 }}>

        {/* Outer ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: `1px solid ${gold}20`,
          }}
        />
        {/* Inner ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 140,
            height: 140,
            borderRadius: "50%",
            border: `1px solid ${gold}15`,
          }}
        />

        {/* Center logo card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "#111009",
            border: `1px solid ${gold}44`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 30px ${gold}22`,
          }}
        >
          <p style={{ fontFamily: "serif", fontSize: 13, fontWeight: 700, color: "#F5EDD6", lineHeight: 1.1, textAlign: "center" }}>
            {word1 || brandName}
          </p>
          {word2 && (
            <p style={{ fontFamily: "serif", fontSize: 13, fontWeight: 700, color: gold, lineHeight: 1.1, textAlign: "center" }}>
              {word2}
            </p>
          )}
          <div style={{ width: 24, height: 1, background: `${gold}55`, margin: "4px 0" }} />
          <p style={{ fontFamily: "monospace", fontSize: 6, color: `${gold}88`, letterSpacing: "0.15em" }}>MAROC</p>
        </motion.div>

        {/* Orbiting keywords */}
        {keywords.map((kw, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + orbitPositions[i].delay, duration: 0.6, ease: "backOut" }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(calc(-50% + ${orbitPositions[i].x}px), calc(-50% + ${orbitPositions[i].y}px))`,
            }}
          >
            <motion.div
              animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              style={{
                background: "#111009",
                border: `1px solid ${gold}${i === 0 ? "66" : "30"}`,
                borderRadius: 20,
                padding: "4px 9px",
                whiteSpace: "nowrap",
              }}
            >
              <p style={{ fontFamily: "serif", fontSize: 9, color: i === 0 ? gold : "#F5EDD699", fontStyle: "italic" }}>
                {kw}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Bottom caption */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{
          fontFamily: "serif",
          fontStyle: "italic",
          fontSize: 11,
          color: `${gold}88`,
          marginTop: 8,
          letterSpacing: "0.05em",
        }}
      >
        Chaque mot porte une intention
      </motion.p>
    </div>
  );
}

// ─── Scene 4: Color Blobs ─────────────────────────────────────────────────────
function Scene4Palette({ brand }: { brand: BrandData }) {
  const palette = brand.brandDNA?.palette || [
    { hex: "#C9A84C", name: "Sable Doré" },
    { hex: "#4A6741", name: "Olivier Vert" },
    { hex: "#8B3A3A", name: "Argan Rouge" },
    { hex: "#E8E0D0", name: "Neige d'Atlas" },
  ];

  const blobConfigs = [
    { x: "35%", y: "28%", size: 130, delay: 0.2, dur: 7 },
    { x: "62%", y: "22%", size: 110, delay: 0.4, dur: 8 },
    { x: "28%", y: "58%", size: 115, delay: 0.6, dur: 6 },
    { x: "64%", y: "60%", size: 105, delay: 0.8, dur: 9 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#050408" }}>

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ position: "absolute", top: 56, left: 20, display: "flex", alignItems: "center", gap: 6 }}
      >
        <div style={{ width: 16, height: 1, background: `${palette[0].hex}88` }} />
        <p style={{ fontFamily: "monospace", fontSize: 8, color: `${palette[0].hex}99`, letterSpacing: "0.2em" }}>
          PALETTE VIVANTE
        </p>
      </motion.div>

      {/* Blobs */}
      {palette.slice(0, 4).map((color, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 0.75, scale: 1 }}
          transition={{ delay: blobConfigs[i].delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            left: blobConfigs[i].x,
            top: blobConfigs[i].y,
            width: blobConfigs[i].size,
            height: blobConfigs[i].size,
            borderRadius: "50%",
            background: color.hex,
            transform: "translate(-50%, -50%)",
            mixBlendMode: "normal",
            filter: "blur(2px)",
          }}
        >
          <motion.div
            animate={{
              borderRadius: [
                "50%",
                "55% 45% 40% 60%",
                "45% 55% 60% 40%",
                "50%",
              ],
              scale: [1, 1.04, 0.97, 1],
            }}
            transition={{ duration: blobConfigs[i].dur, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "100%", height: "100%", background: color.hex, borderRadius: "50%" }}
          />
        </motion.div>
      ))}

      {/* Dark overlay for depth */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, #05040888 100%)",
        pointerEvents: "none",
      }} />

      {/* Color swatches bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: 20,
          right: 20,
          background: "#0a090e99",
          backdropFilter: "blur(12px)",
          borderRadius: 20,
          padding: "14px 16px",
          border: "1px solid #ffffff0f",
        }}
      >
        <p style={{ fontFamily: "monospace", fontSize: 7, color: "#ffffff44", letterSpacing: "0.2em", marginBottom: 10 }}>
          COULEURS DE MARQUE
        </p>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          {palette.slice(0, 4).map((color, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}
            >
              <div style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: color.hex,
                border: "2px solid #ffffff15",
              }} />
              <p style={{ fontFamily: "monospace", fontSize: 6.5, color: "#ffffff66", textAlign: "center", maxWidth: 44 }}>
                {color.name?.split(" ").slice(-1)[0] || color.name}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Scene 5: Script / Cinematic ─────────────────────────────────────────────
function Scene5Script({ brand }: { brand: BrandData }) {
  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";
  const brandName = brand.brandName || "BRAND";
  const voiceover = brand.brandDNA?.script?.[0]?.voiceover ||
    "De la terre naît ce que le soleil a pris des années à mûrir.";
  const shots = brand.brandDNA?.script?.[0]?.shots || [
    "Cueillir un fruit",
    "Toucher la terre",
    "Regarder le ciel",
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#070608" }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ position: "absolute", top: 56, left: 20, right: 20 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#FF453A" }} />
          <p style={{ fontFamily: "monospace", fontSize: 8, color: "#FF453A", letterSpacing: "0.15em" }}>
            SCRIPT CINÉMA
          </p>
          <div style={{ marginLeft: "auto", border: `1px solid ${gold}55`, borderRadius: 20, padding: "3px 10px" }}>
            <p style={{ fontFamily: "monospace", fontSize: 8, color: gold }}>30S</p>
          </div>
        </div>
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: "#F5EDD6" }}
        >
          Scène 01
        </motion.p>
      </motion.div>

      {/* Voiceover card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        style={{
          position: "absolute",
          top: 140,
          left: 20,
          right: 20,
          background: "#0f0e12",
          borderRadius: 16,
          padding: "16px",
          border: "1px solid #ffffff0d",
        }}
      >
        <p style={{ fontFamily: "monospace", fontSize: 7, color: "#ffffff44", letterSpacing: "0.15em", marginBottom: 10 }}>
          VOICE-OVER
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{
            fontFamily: "serif",
            fontSize: 18,
            fontWeight: 600,
            color: "#F5EDD6",
            lineHeight: 1.45,
          }}
        >
          {voiceover}
        </motion.p>
      </motion.div>

      {/* Shot list */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        style={{ position: "absolute", top: 310, left: 20, right: 20 }}
      >
        <p style={{ fontFamily: "monospace", fontSize: 7, color: "#ffffff33", letterSpacing: "0.2em", marginBottom: 12 }}>
          LISTE DE PLANS
        </p>
        {shots.slice(0, 4).map((shot, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}
          >
            <div style={{
              width: 20,
              height: 20,
              borderRadius: 6,
              background: `${gold}22`,
              border: `1px solid ${gold}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <div style={{ width: 8, height: 8, background: gold, borderRadius: 2 }} />
            </div>
            <p style={{ fontFamily: "monospace", fontSize: 8, color: "#ffffff44", width: 30 }}>
              0:{String(i * 6).padStart(2, "0")}
            </p>
            <p style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 14, color: "#F0E8D0" }}>
              {shot}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{
          position: "absolute",
          bottom: 36,
          left: 20,
          right: 20,
          borderTop: `1px solid ${gold}22`,
          paddingTop: 10,
        }}
      >
        <p style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 10, color: `${gold}88` }}>
          {brandName.toUpperCase()} · Récolte 2025
        </p>
      </motion.div>
    </div>
  );
}

// ─── Scene 6: Slogan Reveal ───────────────────────────────────────────────────
function Scene6Reveal({ brand }: { brand: BrandData }) {
  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";
  const brandName = brand.brandName || "BRAND";
  const slogan = brand.brandDNA?.slogans?.[1] || brand.brandDNA?.statement || "Nature en soi.";
  const [part1, ...rest] = slogan.split(" ");
  const part2 = rest.join(" ");
  const location = brand.location || "Souss-Massa, Maroc";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#060509" }}>

      {/* Background radial */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 2 }}
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 70% 50% at 50% 55%, ${gold}10 0%, transparent 75%)`,
          pointerEvents: "none",
        }}
      />

      {/* Thin vertical line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          top: 80,
          left: "50%",
          transform: "translateX(-50%)",
          width: 1,
          height: 60,
          background: `linear-gradient(180deg, transparent, ${gold}66)`,
          transformOrigin: "top",
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          position: "absolute",
          top: 140,
          left: "50%",
          transform: "translateX(-50%)",
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: gold,
        }}
      />

      {/* Main slogan */}
      <div style={{ textAlign: "center" }}>
        <motion.p
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "serif",
            fontStyle: "italic",
            fontSize: 46,
            fontWeight: 700,
            color: "#F5EDD6",
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
          }}
        >
          {part1}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.85, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "serif",
            fontStyle: "italic",
            fontSize: 46,
            fontWeight: 700,
            color: gold,
            lineHeight: 0.95,
          }}
        >
          {part2 || "en soi."}
        </motion.p>
      </div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        style={{ width: 32, height: 1, background: `${gold}55`, margin: "24px 0 20px" }}
      />

      {/* Brand name */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.6em" }}
        animate={{ opacity: 1, letterSpacing: "0.35em" }}
        transition={{ delay: 1.4, duration: 0.9 }}
        style={{
          fontFamily: "serif",
          fontSize: 14,
          fontWeight: 700,
          color: "#F5EDD6",
          letterSpacing: "0.35em",
        }}
      >
        {brandName.toUpperCase()}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        style={{
          fontFamily: "monospace",
          fontSize: 9,
          color: `${gold}77`,
          marginTop: 6,
          letterSpacing: "0.1em",
        }}
      >
        Pureté du terroir · {location}
      </motion.p>

      {/* Bottom credit */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 34,
          fontFamily: "monospace",
          fontSize: 7,
          color: "#ffffff33",
          letterSpacing: "0.15em",
        }}
      >
        Generated by Studio Créatif
      </motion.p>
    </div>
  );
}

// ─── Cinematic Phone ──────────────────────────────────────────────────────────
function CinematicPhone({ brand }: { brand: BrandData }) {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [6, -6]), { stiffness: 150, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-6, 6]), { stiffness: 150, damping: 25 });

  const gold = brand.brandDNA?.palette?.[0]?.hex || "#C9A84C";
  const SCENES = 6;
  // Scene durations in ms
  const durations = [5000, 6000, 6500, 5500, 7000, 6000];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      setScene((s) => (s + 1) % SCENES);
    }, durations[scene]);
    return () => clearTimeout(t);
  }, [scene, paused]);

  const scenes = [
    <Scene1Hero brand={brand} />,
    <Scene2Quote brand={brand} />,
    <Scene3DNA brand={brand} />,
    <Scene4Palette brand={brand} />,
    <Scene5Script brand={brand} />,
    <Scene6Reveal brand={brand} />,
  ];

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto select-none"
      style={{ perspective: 1200, rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ y: 80, opacity: 0, rotateY: -15 }}
      animate={{ y: 0, opacity: 1, rotateY: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: 50,
            background: `radial-gradient(ellipse at 50% 60%, ${gold}18, transparent 70%)`,
            filter: "blur(20px)",
            transform: "scale(1.1)",
          }} />

        {/* Phone shell */}
        <div
          style={{
            position: "relative",
            width: 270,
            height: 580,
            borderRadius: 50,
            background: "linear-gradient(160deg, #232323 0%, #0c0c0c 100%)",
            boxShadow: `
              0 0 0 1px #2e2e2e,
              0 0 0 2px #1a1a1a,
              0 60px 120px rgba(0,0,0,0.95),
              inset 0 1px 0 rgba(255,255,255,0.08),
              0 0 60px ${gold}18
            `,
            overflow: "hidden",
          }}
        >
          {/* Status bar */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 48,
            zIndex: 30,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 20px 6px",
          }}>
            <p style={{ fontFamily: "monospace", fontSize: 9, fontWeight: 600, color: "#ffffff88" }}>9:41</p>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {[3, 4, 5].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, background: "#ffffff88", borderRadius: 1 }} />
              ))}
              <div style={{ width: 14, height: 8, border: "1px solid #ffffff66", borderRadius: 2, marginLeft: 4, position: "relative" }}>
                <div style={{ position: "absolute", inset: 1, background: "#ffffff88", borderRadius: 1 }} />
              </div>
            </div>
          </div>

          {/* Dynamic island */}
          <div style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 40,
            width: 88,
            height: 28,
            background: "#000",
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1a1a1a" }} />
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#111" }} />
          </div>

          {/* Scene area */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={scene}
                style={{ position: "absolute", inset: 0 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
                {scenes[scene]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress dots + tap to pause */}
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 50,
              display: "flex",
              gap: 5,
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => setPaused((p) => !p)}
          >
            {[...Array(SCENES)].map((_, i) => (
              <motion.div
                key={i}
                onClick={(e) => { e.stopPropagation(); setScene(i); }}
                animate={{ width: i === scene ? 16 : 5, opacity: i === scene ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                style={{
                  height: 5,
                  borderRadius: 3,
                  background: i === scene ? gold : "#ffffff",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          {/* Progress bar for current scene */}
          {!paused && (
            <motion.div
              key={`bar-${scene}`}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: 2,
                background: gold,
                zIndex: 50,
              }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: durations[scene] / 1000, ease: "linear" }}
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Step6Export() {
  const { generatedBrand, prevStep, resetAll } = useStudioStore();
  const [shareUrl, setShareUrl] = useState<string>("");
  const [ready, setReady] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [registering, setRegistering] = useState(true);

  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailError, setEmailError] = useState("");

  const sendEmailWithPdf = async (email: string) => {
    console.log(`Sending email with PDF to: ${email}`);
    await new Promise((resolve) => setTimeout(resolve, 800));
  };

  const handleDownloadOnly = async () => {
    setShowEmailModal(false);
    await handleDownloadPDF();
  };

  const handleSendAndDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) {
      setEmailError("L'adresse e-mail est requise.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(emailInput)) {
      setEmailError("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    setEmailError("");
    setIsSendingEmail(true);
    try {
      await sendEmailWithPdf(emailInput);
      setShowEmailModal(false);
      await handleDownloadPDF();
    } catch (error) {
      console.error("Email sending failed:", error);
      alert("Une erreur est survenue lors de l'envoi de l'e-mail.");
    } finally {
      setIsSendingEmail(false);
    }
  };

  useEffect(() => {
    if (!generatedBrand) return;

    const register = async () => {
      try {
        const res = await fetch("/api/export", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            brandId: generatedBrand.id,
            brandName: (generatedBrand as any).brandName || generatedBrand.id,
            data: generatedBrand,
          }),
        });
        const json = await res.json();
        if (json.shareUrl) setShareUrl(json.shareUrl);
      } catch {
        setShareUrl(`${window.location.origin}/share/${generatedBrand.id}`);
      } finally {
        setRegistering(false);
      }
    };

    register();
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, [generatedBrand]);

  const handleDownloadPDF = async () => {
    if (!generatedBrand) return;
    setIsExporting(true);
    try {
      const blob = await generateBrandPDF(generatedBrand);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `brandkit-${(generatedBrand as any).brandName || generatedBrand.id}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (e) {
      console.error("PDF error:", e);
      alert("Erreur lors de la génération du PDF.");
    } finally {
      setIsExporting(false);
    }
  };

  if (!generatedBrand) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p style={{ color: "var(--text-secondary)" }}>Aucune marque générée.</p>
        <button onClick={prevStep} className="mt-4 px-6 py-2 rounded-full border"
          style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>
          Retour
        </button>
      </div>
    );
  }

  const brandName = (generatedBrand as any).brandName || generatedBrand.id?.replace(/-/g, " ") || "Brand";
  const primary = generatedBrand.brandDNA?.palette?.[0]?.hex || "#C9A84C";

  return (
    <div className="relative min-h-screen w-full overflow-hidden"
      style={{ background: "var(--bg-base)" }}>

      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: primary, transform: "translate(-30%, -30%)" }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[100px] opacity-8 pointer-events-none"
        style={{ background: primary, transform: "translate(30%, 30%)" }} />

      {/* Top bar */}
      <div className="relative z-10 flex justify-between items-center px-8 md:px-12 py-5"
        style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <AnimatePresence>
          {ready && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: "#22C55E18", color: "#22C55E", border: "1px solid #22C55E30" }}
            >
              <Check size={11} />
              Your Brand Kit is ready
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div key={s} className="rounded-full"
                style={{
                  width: s === 6 ? "20px" : "6px",
                  height: "6px",
                  background: s === 6 ? primary : s < 6 ? primary + "60" : "var(--border-default)",
                  transition: "all 0.3s",
                }} />
            ))}
          </div>
          <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
            STEP 06 / TAKE-AWAY
          </span>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 md:gap-16 px-8 md:px-12 py-10 items-center min-h-[calc(100vh-80px)]">

        {/* LEFT */}
        <motion.div
          className="flex flex-col gap-8"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h1 className="font-light leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--text-primary)", fontFamily: "var(--font-display, serif)" }}>
              Your Brand Kit
              <span className="block" style={{ color: "var(--text-tertiary)", fontWeight: 300 }}>is ready.</span>
            </h1>
            <p className="mt-4 leading-relaxed max-w-md text-base"
              style={{ color: "var(--text-secondary)" }}>
              Scannez le QR code pour recevoir instantanément votre identité complète — slogans, palette, script et visuels.
            </p>
          </div>

          {/* QR Card */}
          <motion.div
            id="qr-code-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex flex-col items-center gap-4 p-6 rounded-3xl w-fit"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-default)",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            {registering ? (
              <div className="w-32 h-32 flex items-center justify-center">
                <motion.div className="w-8 h-8 border-2 border-t-transparent rounded-full"
                  style={{ borderColor: primary }}
                  animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-white">
                <QRCodeSVG value={shareUrl || window.location.href} size={140} bgColor="#ffffff" fgColor="#0A0907" level="M" />
              </div>
            )}
            <div className="text-center">
              <p className="text-xs font-mono uppercase tracking-widest mb-1"
                style={{ color: "var(--text-tertiary)" }}>
                SCAN TO DOWNLOAD YOUR BRAND KIT
              </p>
              <p className="text-xs font-mono" style={{ color: primary }}>
                studiocréatif.co/kit/{" "}
                <span style={{ color: "var(--text-tertiary)" }}>{generatedBrand.id?.slice(0, 8)}</span>
              </p>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              id="download-pdf-btn"
              onClick={() => {
                if (!isExporting) {
                  setEmailInput("");
                  setEmailError("");
                  setShowEmailModal(true);
                }
              }}
              disabled={isExporting}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold"
              style={{ background: downloaded ? "#22C55E" : primary, color: "#fff" }}
              whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${primary}50` }}
              whileTap={{ scale: 0.97 }}
            >
              {downloaded ? (
                <><Check size={16} /> Téléchargé !</>
              ) : isExporting ? (
                <>
                  <motion.div className="w-4 h-4 border-2 border-t-transparent rounded-full border-white"
                    animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                  Génération...
                </>
              ) : (
                <><Download size={16} /> Download PDF Kit</>
              )}
            </motion.button>
            <button onClick={prevStep}
              className="flex items-center gap-2 px-5 py-3.5 rounded-full text-sm"
              style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}>
              <ArrowLeft size={14} /> Retour
            </button>
            <button id="reset-all-btn" onClick={resetAll}
              className="flex items-center gap-2 px-5 py-3.5 rounded-full text-sm"
              style={{ border: "1.5px solid var(--border-default)", color: "var(--text-secondary)" }}>
              <RotateCcw size={14} /> Nouvelle marque
            </button>
          </motion.div>

          <p className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>
            · 2 pages · Brand Identity System · High Quality Export
          </p>
        </motion.div>

        {/* RIGHT — Cinematic Phone */}
        <motion.div
          id="floating-phone-container"
          className="flex justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <CinematicPhone brand={generatedBrand as BrandData} />
        </motion.div>
      </div>

      {/* Footer strip */}
      <motion.div
        className="relative z-10 px-8 md:px-12 pb-6 flex items-center justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-[10px] font-mono uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
          · BRAND IDENTITY SYSTEM
        </p>
        <p className="text-[10px] font-mono uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
          STUDIO CRÉATIF — SOUSS-MASSA ©{new Date().getFullYear()}
        </p>
      </motion.div>

      {/* Email Capture Modal Overlay */}
      <AnimatePresence>
        {showEmailModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            {/* Backdrop area close interaction */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isSendingEmail) setShowEmailModal(false);
              }}
              className="absolute inset-0 cursor-default"
            />

            {/* Modal window container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="relative w-full max-w-md bg-[#0f0e0c]/95 border border-neutral-800/80 rounded-3xl p-6 shadow-[0_20px_50px_rgba(249,115,22,0.15)] overflow-hidden z-10"
            >
              {/* Close button */}
              <button
                onClick={() => {
                  if (!isSendingEmail) setShowEmailModal(false);
                }}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                <X size={16} />
              </button>

              <div className="flex flex-col items-center text-center mt-2">
                {/* Logo/visual header */}
                <div className="w-12 h-12 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center text-brand mb-4">
                  <Sparkles size={20} className="animate-pulse" />
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                  Send your Brand Kit to your email?
                </h3>
                <p className="text-xs text-neutral-400 mt-2 max-w-[280px]">
                  Optional — you can also skip and download directly.
                </p>

                <form onSubmit={handleSendAndDownload} className="w-full flex flex-col gap-4 mt-6">
                  <div className="flex flex-col gap-1.5 text-left">
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      disabled={isSendingEmail}
                      className="w-full bg-[#141210]/60 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-brand/50 focus:shadow-[0_0_15px_rgba(249,115,22,0.08)] transition-all"
                    />
                    {emailError && (
                      <span className="text-[10px] text-red-500 font-medium pl-1">
                        {emailError}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 mt-2 w-full">
                    {/* Primary trigger */}
                    <button
                      type="submit"
                      disabled={isSendingEmail}
                      className="w-full py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-brand to-[#C1440E] text-white hover:shadow-[0_4px_15px_rgba(249,115,22,0.2)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSendingEmail ? (
                        <>
                          <motion.div
                            className="w-3.5 h-3.5 border-2 border-t-transparent rounded-full border-white"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
                        </>
                      ) : (
                        "Send + Download"
                      )}
                    </button>

                    {/* Secondary trigger */}
                    <button
                      type="button"
                      onClick={handleDownloadOnly}
                      disabled={isSendingEmail}
                      className="w-full py-3 rounded-full text-xs font-bold uppercase tracking-widest border border-neutral-800 bg-[#141210]/60 hover:bg-[#141210]/90 text-neutral-400 hover:text-white transition-all cursor-pointer"
                    >
                      Download only
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}