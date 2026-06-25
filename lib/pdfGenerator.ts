

import { jsPDF } from "jspdf";
import { GeneratedBrand } from "../store/useStudioStore";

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

// Helper: get image as data URL (Base64)
async function getImageDataUrl(url: string): Promise<{ dataUrl: string; ext: string }> {
  if (url.startsWith("data:")) {
    const ext = url.split(";")[0].split("/")[1] || "JPEG";
    return { dataUrl: url, ext: ext.toUpperCase() };
  }

  const ext = url.includes(".png") ? "PNG" : url.includes(".webp") ? "WEBP" : "JPEG";

  if (url.startsWith("http")) {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    const base64 = typeof btoa === "function"
      ? btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
      : Buffer.from(arrayBuffer).toString("base64");
    return {
      dataUrl: `data:image/${ext.toLowerCase()};base64,${base64}`,
      ext,
    };
  }

  if (url.startsWith("/")) {
    if (typeof window !== "undefined") {
      const absoluteUrl = window.location.origin + url;
      const response = await fetch(absoluteUrl);
      const arrayBuffer = await response.arrayBuffer();
      const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
      return {
        dataUrl: `data:image/${ext.toLowerCase()};base64,${base64}`,
        ext,
      };
    } else {
      try {
        const fs = eval("require")("fs");
        const path = eval("require")("path");
        let filePath = "";
        if (url.startsWith("/data/")) {
          filePath = path.join(process.cwd(), url);
        } else {
          filePath = path.join(process.cwd(), "public", url);
        }
        if (fs.existsSync(filePath)) {
          const fileBuffer = fs.readFileSync(filePath);
          const base64 = fileBuffer.toString("base64");
          return {
            dataUrl: `data:image/${ext.toLowerCase()};base64,${base64}`,
            ext,
          };
        }
      } catch (err) {
        console.error("Error reading local image file on server:", err);
      }

      // Fallback on server: if fs fails or file does not exist, fetch over HTTP using NEXT_PUBLIC_APP_URL
      try {
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
        const absoluteUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) + url : baseUrl + url;
        console.log(`🌐 Server fetching fallback for local image: ${absoluteUrl}`);
        const response = await fetch(absoluteUrl);
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const base64 = Buffer.from(arrayBuffer).toString("base64");
          return {
            dataUrl: `data:image/${ext.toLowerCase()};base64,${base64}`,
            ext,
          };
        } else {
          console.warn(`⚠️ Fetching local image fallback returned status: ${response.status}`);
        }
      } catch (err) {
        console.error("Error fetching local image fallback on server:", err);
      }
    }
  }

  throw new Error(`Unsupported image path or URL: ${url}`);
}

export async function generateBrandPDF(brand: GeneratedBrand, _elementId?: string): Promise<Blob> {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const W = 210;
  const H = 297;

  const brandName = (brand as any).brandName || brand.id.replace(/-/g, " ");
  
  const tagline = (brand as any).tagline || brand.brandDNA.tone;
  const primaryHex = brand.brandDNA.palette[0]?.hex || "#F97316";
  const secondaryHex = brand.brandDNA.palette[1]?.hex || "#1C1A17";
  const [pr, pg, pb] = hexToRgb(primaryHex);
  const [sr, sg, sb] = hexToRgb(secondaryHex);

  // ── PAGE 1: COVER ──────────────────────────────────────────────────────────

  // Background
  pdf.setFillColor(10, 9, 7);
  pdf.rect(0, 0, W, H, "F");

  // Top accent bar
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(0, 0, W, 2, "F");

  // Subtle gradient overlay (simulated with rectangles)
  for (let i = 0; i < 60; i++) {
    const alpha = (60 - i) / 60 * 0.08;
    pdf.setFillColor(pr, pg, pb);
    pdf.setGState(pdf.GState({ opacity: alpha }));
    pdf.rect(0, H - 60 + i, W, 1, "F");
  }
  pdf.setGState(pdf.GState({ opacity: 1 }));

  // Left orange accent line
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(16, 40, 1.5, 40, "F");

  // Brand name — large
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(52);
  pdf.setTextColor(245, 245, 240);
  pdf.text(brandName.toUpperCase(), 22, 68);

  // Tagline
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(14);
  pdf.setTextColor(pr, pg, pb);
  pdf.text(`« ${tagline} »`, 22, 82);

  // Divider
  pdf.setDrawColor(40, 38, 35);
  pdf.setLineWidth(0.3);
  pdf.line(16, 92, W - 16, 92);

  // Tone + positioning
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(120, 115, 108);
  const pos = (brand as any).positioning || "premium";
  pdf.text(`${brand.brandDNA.tone}  ·  ${pos.toUpperCase()}  ·  SOUSS-MASSA`, 22, 100);

  // Slogans on cover (moved UP)
  const sloganY = 108;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(120, 115, 108);
  pdf.text("SLOGANS", 16, sloganY - 4);

  brand.brandDNA.slogans.forEach((slogan, i) => {
    pdf.setFillColor(28, 26, 23);
    pdf.roundedRect(16, sloganY + i * 12, W - 32, 10, 2, 2, "F");
    // Left accent dot
    pdf.setFillColor(pr, pg, pb);
    pdf.circle(22, sloganY + i * 12 + 5, 1.2, "F");
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    pdf.setTextColor(220, 215, 210);
    pdf.text(`« ${slogan} »`, 28, sloganY + i * 12 + 6.5);
  });

  // Color palette on cover (moved UP)
  const swatchY = 154;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(120, 115, 108);
  pdf.text("PALETTE", 16, swatchY - 4);

  brand.brandDNA.palette.forEach((color, i) => {
    const x = 16 + i * 46;
    const [cr, cg, cb] = hexToRgb(color.hex);
    pdf.setFillColor(cr, cg, cb);
    pdf.roundedRect(x, swatchY, 38, 20, 3, 3, "F");
    pdf.setFontSize(6);
    pdf.setTextColor(isDark(color.hex) ? 240 : 30, isDark(color.hex) ? 235 : 25, isDark(color.hex) ? 230 : 20);
    pdf.text(color.name.slice(0, 12), x + 3, swatchY + 8);
    pdf.setTextColor(isDark(color.hex) ? 200 : 60, isDark(color.hex) ? 195 : 55, isDark(color.hex) ? 190 : 50);
    pdf.text(color.hex.toUpperCase(), x + 3, swatchY + 14);
  });

  // Poster Image on cover (moved DOWN, full-width, cover fit)
  const imageY = 185;
  const imageH = 80;
  if (brand.posterImageUrl) {
    try {
      const { dataUrl, ext } = await getImageDataUrl(brand.posterImageUrl);
      pdf.saveGraphicsState();
      pdf.rect(0, imageY, W, imageH);
      pdf.clip();
      // Cover fit: assume square 1:1 image, draw full W width, centered vertically
      pdf.addImage(dataUrl, ext, 0, imageY - (W - imageH) / 2, W, W);
      pdf.restoreGraphicsState();
    } catch (err) {
      console.error("Failed to render poster image:", err);
      // Skip image if fetch/read fails, draw dark placeholder
      pdf.setFillColor(28, 26, 23);
      pdf.rect(0, imageY, W, imageH, "F");
    }
  } else {
    pdf.setFillColor(28, 26, 23);
    pdf.rect(0, imageY, W, imageH, "F");
  }

  // Small caption below the poster image
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  pdf.setTextColor(120, 115, 108);
  pdf.text("Affiche Publicitaire Générée par IA", W / 2, imageY + imageH + 6, { align: "center" });

  // Footer page 1
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(60, 55, 50);
  pdf.text("STUDIO CRÉATIF — SOUSS-MASSA AI BRAND GENERATOR", 16, H - 10);
  pdf.setTextColor(pr, pg, pb);
  pdf.text(new Date().getFullYear().toString(), W - 16, H - 10, { align: "right" });

  // ── PAGE 2: BRAND DETAILS ─────────────────────────────────────────────────
  pdf.addPage();

  pdf.setFillColor(10, 9, 7);
  pdf.rect(0, 0, W, H, "F");
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(0, 0, W, 2, "F");

  // Page header
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(28);
  pdf.setTextColor(245, 245, 240);
  pdf.text("Brand Identity", 16, 20);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(120, 115, 108);
  pdf.text("System complet de l'identité de marque", 16, 28);
  pdf.setDrawColor(40, 38, 35);
  pdf.line(16, 34, W - 16, 34);

  // Centered circular label image at the top of Page 2 (before Script)
  const labelD = 50; // Diameter in mm
  const labelX = (W - labelD) / 2; // Centered
  const labelY = 40; 
  if (brand.labelImageUrl) {
    try {
      const { dataUrl, ext } = await getImageDataUrl(brand.labelImageUrl);
      pdf.saveGraphicsState();
      pdf.circle(W / 2, labelY + labelD / 2, labelD / 2);
      pdf.clip();
      pdf.addImage(dataUrl, ext, labelX, labelY, labelD, labelD);
      pdf.restoreGraphicsState();
    } catch (err) {
      console.error("Failed to render label image:", err);
      // Draw circular placeholder
      pdf.setFillColor(28, 26, 23);
      pdf.circle(W / 2, labelY + labelD / 2, labelD / 2, "F");
    }
  } else {
    pdf.setFillColor(28, 26, 23);
    pdf.circle(W / 2, labelY + labelD / 2, labelD / 2, "F");
  }

  // Label caption
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  pdf.setTextColor(120, 115, 108);
  pdf.text("Identité Visuelle Produit", W / 2, labelY + labelD + 6, { align: "center" });

  // SOCIAL SCRIPT section (moved down to fit the label image)
  let y2 = labelY + labelD + 16; 

  const sectionTitle = (title: string, yPos: number) => {
    pdf.setFillColor(pr, pg, pb);
    pdf.rect(16, yPos, 3, 8, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(pr, pg, pb);
    pdf.text(title, 22, yPos + 6);
    return yPos + 14;
  };

  y2 = sectionTitle("SCRIPT RÉSEAUX SOCIAUX", y2);

  // Opening
  pdf.setFillColor(20, 18, 15);
  pdf.roundedRect(16, y2, W - 32, 22, 3, 3, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(pr, pg, pb);
  pdf.text("SCÈNE D'OUVERTURE", 22, y2 + 7);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(200, 195, 190);
  const openingLines = pdf.splitTextToSize(brand.socialScript.opening, W - 48);
  pdf.text(openingLines.slice(0, 2), 22, y2 + 13);
  y2 += 28;

  // Gestures
  pdf.setFillColor(20, 18, 15);
  pdf.roundedRect(16, y2, W - 32, 28, 3, 3, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(pr, pg, pb);
  pdf.text("GESTES À FILMER", 22, y2 + 7);
  brand.socialScript.gestures.slice(0, 3).forEach((g, i) => {
    pdf.setFillColor(pr, pg, pb);
    pdf.circle(24, y2 + 14 + i * 6, 1.5, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(200, 195, 190);
    pdf.text(g.slice(0, 70), 28, y2 + 15 + i * 6);
  });
  y2 += 34;

  // Voiceover
  pdf.setFillColor(20, 18, 15);
  pdf.roundedRect(16, y2, W - 32, 22, 3, 3, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(pr, pg, pb);
  pdf.text("VOIX OFF — DARIJA & FRANÇAIS", 22, y2 + 7);
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(9);
  pdf.setTextColor(200, 195, 190);

  const rawVo = brand.socialScript.voiceover;
  const voText = typeof rawVo === "string" 
    ? rawVo 
    : (rawVo ? [rawVo.darija, rawVo.fr].filter(Boolean).join(" / ") : "");

  const voLines = pdf.splitTextToSize(`"${voText}"`, W - 48);
  pdf.text(voLines.slice(0, 2), 22, y2 + 14);
  y2 += 28;

  // Hashtags
  y2 = sectionTitle("HASHTAGS SOUSS-MASSA", y2);
  let hx = 16;
  let hy = y2;
  brand.socialScript.hashtags.forEach((tag) => {
    const tw = pdf.getTextWidth(tag) + 8;
    if (hx + tw > W - 16) { hx = 16; hy += 10; }
    pdf.setFillColor(pr * 0.15 + 5, pg * 0.15 + 4, pb * 0.15 + 3);
    pdf.roundedRect(hx, hy, tw, 7, 1.5, 1.5, "F");
    pdf.setFontSize(7);
    pdf.setTextColor(pr, pg, pb);
    pdf.text(tag, hx + 4, hy + 5);
    hx += tw + 4;
  });
  y2 = hy + 18;

  // Mood words if available
  const moodWords = (brand as any).moodWords || [];
  if (moodWords.length > 0) {
    y2 = sectionTitle("UNIVERS DE MARQUE", y2);
    moodWords.forEach((word: string, i: number) => {
      const col = i % 2 === 0 ? [pr, pg, pb] : [sr, sg, sb];
      pdf.setFillColor(col[0], col[1], col[2]);
      pdf.setGState(pdf.GState({ opacity: 0.15 }));
      pdf.roundedRect(16 + i * 38, y2, 34, 12, 2, 2, "F");
      pdf.setGState(pdf.GState({ opacity: 1 }));
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(col[0], col[1], col[2]);
      pdf.text(word.slice(0, 12), 16 + i * 38 + 3, y2 + 8);
    });
    y2 += 20;
  }

  // Footer p2
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(60, 55, 50);
  pdf.text("STUDIO CRÉATIF — SOUSS-MASSA AI BRAND GENERATOR", 16, H - 10);
  pdf.setTextColor(pr, pg, pb);
  pdf.text("02", W - 16, H - 10, { align: "right" });

  return pdf.output("blob");
}