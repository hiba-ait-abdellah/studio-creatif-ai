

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

  // Poster image if available
  if (brand.posterImageUrl && brand.posterImageUrl.startsWith("http")) {
    try {
      const response = await fetch(brand.posterImageUrl);
      const arrayBuffer = await response.arrayBuffer();
      const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
      const ext = brand.posterImageUrl.includes(".png") ? "PNG" : "JPEG";
      pdf.addImage(`data:image/${ext.toLowerCase()};base64,${base64}`, ext, 16, 108, W - 32, 80);
    } catch {
      // Skip image if fetch fails
      pdf.setFillColor(28, 26, 23);
      pdf.roundedRect(16, 108, W - 32, 80, 4, 4, "F");
      pdf.setFontSize(10);
      pdf.setTextColor(80, 75, 70);
      pdf.text("Visual Identity", W / 2, 150, { align: "center" });
    }
  } else {
    pdf.setFillColor(28, 26, 23);
    pdf.roundedRect(16, 108, W - 32, 80, 4, 4, "F");
  }

  // Color palette on cover
  const swatchY = 200;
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

  // Slogans on cover
  const sloganY = 235;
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

  // Footer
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
  pdf.text("Brand Identity", 16, 30);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(120, 115, 108);
  pdf.text("System complet de l'identité de marque", 16, 38);
  pdf.setDrawColor(40, 38, 35);
  pdf.line(16, 44, W - 16, 44);

  // SOCIAL SCRIPT section
  let y2 = 54;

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
  const voLines = pdf.splitTextToSize(`"${brand.socialScript.voiceover}"`, W - 48);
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