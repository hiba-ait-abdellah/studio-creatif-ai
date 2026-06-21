"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Home, AlertCircle } from "lucide-react";
import Link from "next/link";
import { generateBrandPDF } from "../../../lib/pdfGenerator";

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
        style={{ background: "var(--bg-base)" }}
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
          <p className="mt-6 text-lg" style={{ color: "var(--text-secondary)" }}>
            Loading your brand...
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
        style={{ background: "var(--bg-base)" }}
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
            className="text-3xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Brand Not Found
          </h1>
          <p style={{ color: "var(--text-secondary)" }} className="mb-2">
            {error || "This brand kit has expired or doesn't exist."}
          </p>
          <p style={{ color: "var(--text-tertiary)" }} className="text-sm">
            QR codes expire after 2 hours
          </p>
        </motion.div>

        <Link
          href="/"
          className="px-8 py-3 rounded-full font-bold text-white flex items-center gap-2 mt-4"
          style={{ background: "var(--primary, #F97316)" }}
        >
          <Home size={18} /> Create New Brand
        </Link>
      </div>
    );
  }

  const brandName = brandData.brandName || id;
  const primary = brandData.brandDNA?.palette?.[0]?.hex || "#F97316";
  const secondary = brandData.brandDNA?.palette?.[1]?.hex || "#D4A017";
  const palette = brandData.brandDNA?.palette || [];

  return (
    <div className="min-h-screen w-full" style={{ background: "var(--bg-base)" }}>
      {/* Ambient glow */}
      <div
        className="fixed top-0 left-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${primary}88, ${secondary}44)`,
          transform: "translate(-30%, -30%)",
        }}
      />

      {/* Top Bar */}
      <div
        className="relative z-10 flex justify-between items-center px-8 py-6"
        style={{ borderBottom: "1px solid var(--border-subtle)" }}
      >
        <motion.h1
          className="font-bold text-2xl"
          style={{ color: "var(--text-primary)" }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {brandName}
        </motion.h1>
        <Link
          href="/"
          className="px-4 py-2 rounded-full text-sm transition-all"
          style={{
            border: "1px solid var(--border-default)",
            color: "var(--text-secondary)",
          }}
        >
          ← New Brand
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 px-8 py-12 items-start">
        {/* Left - Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6 pt-8"
        >
          <div>
            <h2
              className="text-5xl font-light mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Your Brand Kit
            </h2>
            <p style={{ color: "var(--text-secondary)" }} className="text-lg">
              Complete identity system ready to download. All colors, typography,
              and brand guidelines included.
            </p>
          </div>

          {/* Color Palette */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-2xl"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-default)",
            }}
          >
            <p
              className="text-xs uppercase tracking-widest mb-4 font-bold"
              style={{ color: primary }}
            >
              Brand Palette
            </p>
            <div className="grid grid-cols-5 gap-3">
              {palette.slice(0, 5).map((color: any, i: number) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center gap-2"
                  whileHover={{ scale: 1.1 }}
                >
                  <div
                    className="w-16 h-16 rounded-lg shadow-lg transition-transform cursor-pointer"
                    style={{
                      backgroundColor: color.hex,
                      border: `2px solid ${color.hex}`,
                    }}
                    title={color.hex}
                  />
                  <span
                    className="text-xs font-mono text-center"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {color.name?.split(" ")[0]}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Download Button */}
          <motion.button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white text-lg"
            style={{ background: downloaded ? "#22C55E" : primary }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {downloaded ? (
              <>✓ Downloaded!</>
            ) : isExporting ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-t-transparent rounded-full border-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
                Generating PDF...
              </>
            ) : (
              <>
                <Download size={20} /> Download PDF Kit
              </>
            )}
          </motion.button>

          <p
            className="text-xs font-mono"
            style={{ color: "var(--text-tertiary)" }}
          >
            · 2 Pages · Brand Identity System
            <br />· High Quality Export · Ready to Share
          </p>
        </motion.div>

        {/* Right - Brand Details */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6 pt-8"
        >
          {/* Slogans */}
          {brandData.brandDNA?.slogans && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${primary}15 0%, ${secondary}08 100%)`,
                border: `1px solid ${primary}30`,
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-4 font-bold"
                style={{ color: primary }}
              >
                Brand Slogans
              </p>
              <ul className="space-y-3">
                {brandData.brandDNA.slogans.slice(0, 3).map((slogan: string, i: number) => (
                  <li
                    key={i}
                    className="text-sm font-medium italic"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    "{slogan}"
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Personality Traits */}
          {brandData.brandDNA?.personality?.traits && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-default)",
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-4 font-bold"
                style={{ color: primary }}
              >
                Personality Traits
              </p>
              <div className="flex flex-wrap gap-2">
                {brandData.brandDNA.personality.traits.slice(0, 8).map((trait: string, i: number) => (
                  <motion.span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      background: primary + "20",
                      color: primary,
                      border: `1px solid ${primary}40`,
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Brand Statement */}
          {brandData.brandDNA?.slogans?.[0] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${primary}15 0%, ${secondary}08 100%)`,
                border: `1px solid ${primary}30`,
              }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-3 font-bold"
                style={{ color: primary }}
              >
                Brand Statement
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "serif" }}
              >
                {brandData.brandDNA.slogans[0]}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="relative z-10 px-8 py-6 border-t"
        style={{ borderColor: "var(--border-subtle)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p
          className="text-xs font-mono uppercase tracking-widest text-center"
          style={{ color: "var(--text-tertiary)" }}
        >
          STUDIO CRÉATIF — SOUSS-MASSA © {new Date().getFullYear()}
        </p>
      </motion.div>
    </div>
  );
}