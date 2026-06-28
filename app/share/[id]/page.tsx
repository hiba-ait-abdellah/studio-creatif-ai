"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Home, AlertCircle } from "lucide-react";
import Link from "next/link";
import { generateBrandPDF } from "../../../lib/pdfGenerator";

// Helper: hex to RGB
function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
    : [249, 115, 22];
}

// Helper: is color dark?
function isDark(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
}

export default function SharePage() {
  const params = useParams();
  const id = params?.id as string;
  const [brandData, setBrandData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [isExporting, setIsExporting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchBrand = async () => {
      try {
        console.log("🔍 Fetching brand:", id);
        const res = await fetch(`/api/export?id=${id}`);

        if (!res.ok) {
          throw new Error(`API returned ${res.status}`);
        }

        const json = await res.json();
        console.log("✅ Brand loaded:", json.data);
        setBrandData(json.data);
      } catch (err: any) {
        console.error("❌ Error loading brand:", err);
        setError(err.message || "Failed to load brand");
      } finally {
        setLoading(false);
      }
    };

    fetchBrand();
  }, [id]);

  const handleDownloadPDF = async () => {
    if (!brandData) return;
    setIsExporting(true);
    try {
      const blob = await generateBrandPDF(brandData);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `brandkit-${brandData.brandName || id}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (e) {
      console.error("PDF error:", e);
      alert("Error generating PDF");
    } finally {
      setIsExporting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ backgroundColor: "#fafaf8" }}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-12 h-12 border-3 border-orange-500/30 border-t-orange-500 rounded-full mx-auto"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="mt-6 text-lg text-[#57534E]">
            Génération de votre kit de marque...
          </p>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (error || !brandData) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen gap-6 px-6"
        style={{ backgroundColor: "#fafaf8" }}
      >
        <motion.div
          className="text-center max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "#EF4444" }}
          >
            <AlertCircle size={32} color="white" />
          </div>
          <h1
            className="text-3xl font-bold mb-2 text-[#141210]"
          >
            Kit de marque introuvable
          </h1>
          <p className="mb-2 text-[#57534E]">
            {error || "Ce kit de marque a expiré ou n'existe pas."}
          </p>
          <p className="text-sm text-[#7a7670]">
            Les codes QR expirent après 2 heures
          </p>
        </motion.div>

        <Link
          href="/"
          className="px-8 py-3 rounded-full font-bold text-white flex items-center gap-2 mt-4 cursor-pointer"
          style={{ background: "#F97316" }}
        >
          <Home size={18} /> Créer une nouvelle marque
        </Link>
      </div>
    );
  }

  const brandName = brandData.brandName || id;
  const tagline = brandData.tagline || brandData.brandDNA?.tone || "Pureté du terroir";
  const primary = brandData.brandDNA?.palette?.[0]?.hex || "#F97316";
  const secondary = brandData.brandDNA?.palette?.[1]?.hex || "#1C1A17";
  const palette = brandData.brandDNA?.palette || [];
  const positioning = brandData.positioning || "premium";
  const moodWords = brandData.moodWords || [];

  return (
    <div className="min-h-screen w-full pb-20 bg-[#fafaf8] text-[#141210]" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
      
      {/* Top sticky bar */}
      <div
        className="sticky top-0 z-50 flex justify-between items-center px-8 py-4 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#e8e6df]"
      >
        <motion.h1
          className="font-bold text-lg text-[#141210]"
          style={{ fontFamily: "serif" }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {brandName.toUpperCase()}
        </motion.h1>
        <div className="flex items-center gap-4">
          <motion.button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-bold text-white text-sm cursor-pointer transition-all hover:opacity-90 shadow-sm"
            style={{ background: downloaded ? "#22C55E" : primary }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {downloaded ? (
              <>✓ Téléchargé !</>
            ) : isExporting ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-t-transparent rounded-full border-white animate-spin"
                />
                Génération...
              </>
            ) : (
              <>
                <Download size={16} /> Télécharger le kit PDF
              </>
            )}
          </motion.button>
          <Link
            href="/"
            className="px-4 py-2 rounded-full text-xs font-semibold border border-[#d4d0c6] text-[#57534E] hover:bg-[#f4f3ef] transition-all"
          >
            Nouveau
          </Link>
        </div>
      </div>

      {/* Main container wrapper */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
        
        {/* PDF Page 1 content card */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#e8e6df] rounded-2xl overflow-hidden p-8 md:p-12 mb-10 flex flex-col gap-8 relative">
          {/* Top colored accent bar */}
          <div className="absolute top-0 left-0 w-full h-1.5" style={{ backgroundColor: primary }} />
          
          {/* Accent vertical line and title */}
          <div className="flex gap-4 items-stretch mt-4">
            <div className="w-1 rounded-full" style={{ backgroundColor: primary }} />
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#141210]" style={{ fontFamily: "serif" }}>
                {brandName.toUpperCase()}
              </h2>
              <p className="text-lg italic mt-1" style={{ color: primary }}>
                « {tagline} »
              </p>
            </div>
          </div>

          {/* Subtitle / Tone Info */}
          <div className="text-[10px] font-mono tracking-widest text-[#7a7670] uppercase">
            {brandData.brandDNA?.tone}  ·  {positioning.toUpperCase()}  ·  SOUSS-MASSA
          </div>

          <hr className="border-[#f4f3ef]" />

          {/* Slogans */}
          {brandData.brandDNA?.slogans && brandData.brandDNA.slogans.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#7a7670] uppercase">Slogans</span>
              <div className="flex flex-col gap-2.5">
                {brandData.brandDNA.slogans.slice(0, 3).map((slogan: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 bg-[#fafaf8] p-3 rounded-lg border border-[#e8e6df]">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: primary }} />
                    <p className="text-sm font-medium italic text-[#3d3a35]">
                      « {slogan} »
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Palette */}
          {palette.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#7a7670] uppercase">Palette</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {palette.slice(0, 5).map((color: any, i: number) => (
                  <div key={i} className="flex flex-col gap-2 p-1 bg-[#fafaf8] rounded-xl border border-[#e8e6df]">
                    <div className="h-16 rounded-lg shadow-inner" style={{ backgroundColor: color.hex }} />
                    <div className="px-1 pb-1">
                      <p className="text-[11px] font-bold truncate text-[#141210]">{color.name}</p>
                      <p className="text-[9px] font-mono text-[#7a7670] uppercase">{color.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Poster image */}
          {brandData.posterImageUrl && (
            <div className="flex flex-col items-center mt-4">
              <div className="w-full h-96 sm:h-[460px] rounded-xl overflow-hidden border border-[#e8e6df] shadow-sm bg-[#fafaf8] relative">
                <img
                  src={brandData.posterImageUrl}
                  alt="Affiche Générée"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs italic text-[#7a7670] mt-3">Affiche Publicitaire Générée par IA</span>
            </div>
          )}
        </div>

        {/* PDF Page 2 content card */}
        <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#e8e6df] rounded-2xl overflow-hidden p-8 md:p-12 mb-10 flex flex-col gap-8 relative">
          <div className="absolute top-0 left-0 w-full h-1.5" style={{ backgroundColor: primary }} />
          
          {/* Section Header */}
          <div className="mt-4">
            <h2 className="text-3xl font-extrabold text-[#141210]" style={{ fontFamily: "serif" }}>
              Brand Identity
            </h2>
            <p className="text-xs text-[#7a7670] mt-1 font-mono uppercase tracking-wider">
              Système complet de l'identité de marque
            </p>
          </div>

          <hr className="border-[#f4f3ef]" />

          {/* Circular Label Image */}
          {brandData.labelImageUrl && (
            <div className="flex flex-col items-center my-4">
              <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white ring-4 ring-[#fafaf8] shadow-sm relative">
                <img
                  src={brandData.labelImageUrl}
                  alt="Label de marque"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs italic text-[#7a7670] mt-3">Identité Visuelle Produit</span>
            </div>
          )}

          {/* Social Script */}
          {brandData.socialScript && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2.5">
                <div className="w-1 h-5" style={{ backgroundColor: primary }} />
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#141210] uppercase">Script Réseaux Sociaux</span>
              </div>

              {/* Scene Opening */}
              {brandData.socialScript.opening && (
                <div className="bg-[#fafaf8] border border-[#e8e6df] rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-[9px] font-mono font-bold tracking-wider uppercase" style={{ color: primary }}>Scène d'ouverture</span>
                  <p className="text-sm text-[#3d3a35] leading-relaxed">{brandData.socialScript.opening}</p>
                </div>
              )}

              {/* Gestures to Film */}
              {brandData.socialScript.gestures && brandData.socialScript.gestures.length > 0 && (
                <div className="bg-[#fafaf8] border border-[#e8e6df] rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-[9px] font-mono font-bold tracking-wider uppercase" style={{ color: primary }}>Gestes à filmer</span>
                  <ul className="flex flex-col gap-2 mt-1">
                    {brandData.socialScript.gestures.slice(0, 3).map((g: string, i: number) => (
                      <li key={i} className="flex gap-2.5 items-start text-sm text-[#3d3a35]">
                        <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: primary }} />
                        <p className="leading-relaxed">{g}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Voiceover */}
              {brandData.socialScript.voiceover && (
                <div className="bg-[#fafaf8] border border-[#e8e6df] rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-[9px] font-mono font-bold tracking-wider uppercase" style={{ color: primary }}>Voix Off — Darija & Français</span>
                  <p className="text-sm italic text-[#3d3a35] leading-relaxed font-serif">
                    {(() => {
                      const rawVo = brandData.socialScript.voiceover;
                      return typeof rawVo === "string" 
                        ? `"${rawVo}"`
                        : `"${[rawVo.darija, rawVo.fr].filter(Boolean).join(" / ")}"`;
                    })()}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Hashtags */}
          {brandData.socialScript?.hashtags && brandData.socialScript.hashtags.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#7a7670] uppercase">Hashtags Souss-Massa</span>
              <div className="flex flex-wrap gap-2">
                {brandData.socialScript.hashtags.map((tag: string, i: number) => (
                  <span key={i} className="px-3 py-1 rounded-full text-xs font-mono font-medium"
                    style={{ backgroundColor: `${primary}15`, color: primary, border: `1px solid ${primary}25` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Brand Universe */}
          {moodWords.length > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#7a7670] uppercase">Univers de Marque</span>
              <div className="flex flex-wrap gap-2">
                {moodWords.map((word: string, i: number) => {
                  const col = i % 2 === 0 ? primary : secondary;
                  return (
                    <span key={i} className="px-3.5 py-1.5 rounded-lg text-xs font-bold border"
                      style={{ backgroundColor: `${col}10`, color: col, borderColor: `${col}25` }}>
                      {word}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center pt-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#7a7670]">
            STUDIO CRÉATIF — SOUSS-MASSA © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}