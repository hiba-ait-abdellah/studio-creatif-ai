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

// Helper: get contrast-safe RGB color
function getContrastColor(fgHex: string, isBackgroundDark: boolean): [number, number, number] {
  const fgIsDark = isDark(fgHex);
  if (isBackgroundDark === fgIsDark) {
    // Conflict! Return light text for dark background, dark text for light background
    return isBackgroundDark ? [245, 245, 240] : [17, 17, 17];
  }
  return hexToRgb(fgHex);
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

  // Handle local path wrapper on browser or server
  if (typeof window !== "undefined") {
    // Browser local path fetch
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve({ dataUrl: reader.result as string, ext });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } else {
    // Node FS fallback
    const fs = require("fs");
    const path = require("path");
    
    // Search both public and absolute paths
    const publicPath = path.join(process.cwd(), "public", url.replace(/^\/|^\.\//, ""));
    const absolutePath = path.isAbsolute(url) ? url : path.join(process.cwd(), url);
    
    for (const filePath of [publicPath, absolutePath]) {
      if (fs.existsSync(filePath)) {
        try {
          const buffer = fs.readFileSync(filePath);
          const base64 = buffer.toString("base64");
          return {
            dataUrl: `data:image/${ext.toLowerCase()};base64,${base64}`,
            ext,
          };
        } catch (err) {
          console.error("Error fetching local image fallback on server:", err);
        }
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

  const isPrimaryDark = isDark(primaryHex);
  const description = (brand.brandDNA as any).description || (brand as any).description || "Une marque conçue avec passion et authenticité pour exprimer sa vision unique.";
  const pos = (brand as any).positioning || "premium";

  // Configure theme (false = White/Light Background, true = Black/Dark Background)
  const isPdfDark = false; 

  const bg = isPdfDark ? [10, 9, 7] : [255, 255, 255];
  const tc = isPdfDark ? [255, 255, 255] : [17, 17, 17]; // #FFFFFF vs #111111
  const sub = isPdfDark ? [255, 255, 255] : [51, 51, 51]; // #FFFFFF vs #333333
  const mut = isPdfDark ? [255, 255, 255] : [140, 135, 130];
  const cardBg = isPdfDark ? [20, 18, 15] : [250, 249, 246];
  const cardBorder = isPdfDark ? [40, 38, 35] : [232, 230, 223];

  const primaryAccent = getContrastColor(primaryHex, isPdfDark);

  // ── PAGE 1: COVER ──────────────────────────────────────────────────────────

  // Background
  pdf.setFillColor(bg[0], bg[1], bg[2]);
  pdf.rect(0, 0, W, H, "F");

  // Top accent bar
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(0, 0, W, 3, "F");

  // Subtle gradient overlay (simulated with light rectangles)
  for (let i = 0; i < 60; i++) {
    const alpha = (60 - i) / 60 * (isPdfDark ? 0.08 : 0.03);
    pdf.setFillColor(pr, pg, pb);
    pdf.setGState(pdf.GState({ opacity: alpha }));
    pdf.rect(0, H - 60 + i, W, 1, "F");
  }
  pdf.setGState(pdf.GState({ opacity: 1 }));

  // Left primary accent line
  pdf.setFillColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  pdf.rect(16, 25, 1.5, 24, "F");

  // Brand name — large
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(40);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(17, 17, 17); // #111111
  }
  pdf.text(brandName.toUpperCase(), 22, 42);

  // Tagline
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(12);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  }
  pdf.text(`« ${tagline} »`, 22, 50);

  // Divider
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.setLineWidth(0.3);
  pdf.line(16, 56, W - 16, 56);

  // Tone + positioning + description card
  const descY = 62;
  pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  pdf.roundedRect(16, descY, W - 32, 22, 3, 3, "F");
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.roundedRect(16, descY, W - 32, 22, 3, 3, "D");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6.5);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(140, 135, 130);
  }
  pdf.text(`${brand.brandDNA.tone.toUpperCase()}  ·  ${pos.toUpperCase()}  ·  SOUSS-MASSA`, 22, descY + 6);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(51, 51, 51); // #333333
  }
  const descLines = pdf.splitTextToSize(description, W - 44);
  pdf.text(descLines.slice(0, 2), 22, descY + 12);

  // Slogans on cover
  const sloganY = 94;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(120, 115, 108);
  }
  pdf.text("SLOGANS", 16, sloganY - 4);

  brand.brandDNA.slogans.slice(0, 3).forEach((slogan, i) => {
    const y = sloganY + i * 11;
    pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
    pdf.roundedRect(16, y, W - 32, 9, 2, 2, "F");
    pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
    pdf.roundedRect(16, y, W - 32, 9, 2, 2, "D");

    // Left accent dot
    pdf.setFillColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
    pdf.circle(22, y + 4.5, 0.8, "F");

    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(9);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(17, 17, 17); // #111111
    }
    pdf.text(`« ${slogan} »`, 26, y + 5.5);
  });

  // Color palette on cover
  const swatchY = 138;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(120, 115, 108);
  }
  pdf.text("PALETTE DE COULEURS DE RÉFÉRENCE", 16, swatchY - 4);

  brand.brandDNA.palette.forEach((color, i) => {
    const x = 16 + i * 36;
    const [cr, cg, cb] = hexToRgb(color.hex);
    pdf.setFillColor(cr, cg, cb);
    pdf.roundedRect(x, swatchY, 28, 15, 2, 2, "F");
    pdf.setFontSize(6);
    pdf.setTextColor(isDark(color.hex) ? 255 : 17, isDark(color.hex) ? 255 : 17, isDark(color.hex) ? 255 : 17);
    pdf.text(color.name.slice(0, 10), x + 2.5, swatchY + 6);
    pdf.setTextColor(isDark(color.hex) ? 230 : 51, isDark(color.hex) ? 230 : 51, isDark(color.hex) ? 230 : 51);
    pdf.text(color.hex.toUpperCase(), x + 2.5, swatchY + 11);
  });

  // Poster Image on cover (Reduced size by 35-40% inside a clean rounded card)
  const cardW = 120;
  const cardH = 85;
  const cardX = (W - cardW) / 2;
  const cardY = 164;

  // Draw card background & border
  pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  pdf.roundedRect(cardX, cardY, cardW, cardH, 4, 4, "F");
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.roundedRect(cardX, cardY, cardW, cardH, 4, 4, "D");

  // Poster image fills the card background completely and takes its exact shape (rounded border)
  const imgX = cardX;
  const imgY = cardY;
  const imgW = cardW;
  const imgH = cardH;

  if (brand.posterImageUrl) {
    try {
      const { dataUrl, ext } = await getImageDataUrl(brand.posterImageUrl);
      pdf.saveGraphicsState();
      pdf.roundedRect(imgX, imgY, imgW, imgH, 4, 4, "F");
      pdf.clip();
      // Cover fit: assume square 1:1 image, draw full card width, centered vertically
      pdf.addImage(dataUrl, ext, imgX, imgY - (imgW - imgH) / 2, imgW, imgW);
      pdf.restoreGraphicsState();
    } catch (err) {
      console.error("Failed to render poster image:", err);
      pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
      pdf.roundedRect(imgX, imgY, imgW, imgH, 4, 4, "F");
    }
  } else {
    pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
    pdf.roundedRect(imgX, imgY, imgW, imgH, 4, 4, "F");
  }

  // Draw card border on top of the image to ensure crisp borders
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(cardX, cardY, cardW, cardH, 4, 4, "D");

  // Small caption below the poster image
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(mut[0], mut[1], mut[2]);
  }
  pdf.text("Affiche Publicitaire Générée par IA", W / 2, cardY + cardH + 5, { align: "center" });

  // Footer page 1
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(mut[0], mut[1], mut[2]);
  }
  pdf.text("STUDIO CRÉATIF — SOUSS-MASSA AI BRAND GENERATOR", 16, H - 10);
  
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  }
  pdf.text(new Date().getFullYear().toString(), W - 16, H - 10, { align: "right" });

  // ── PAGE 2: BRAND DETAILS ─────────────────────────────────────────────────
  pdf.addPage();

  // Background
  pdf.setFillColor(bg[0], bg[1], bg[2]);
  pdf.rect(0, 0, W, H, "F");

  // Top accent bar
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(0, 0, W, 3, "F");

  // Page header
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(24);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(17, 17, 17); // #111111
  }
  pdf.text("Brand Identity", 16, 20);
  
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(mut[0], mut[1], mut[2]);
  }
  pdf.text("Système complet de l'identité de marque", 16, 28);
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.line(16, 32, W - 16, 32);

  // Centered circular label image at the top of Page 2 (before Script)
  const labelD = 36; // Diameter in mm
  const labelX = (W - labelD) / 2; // Centered
  const labelY = 36; 
  if (brand.labelImageUrl) {
    try {
      const { dataUrl, ext } = await getImageDataUrl(brand.labelImageUrl);
      pdf.saveGraphicsState();
      pdf.circle(W / 2, labelY + labelD / 2, labelD / 2);
      pdf.clip();
      pdf.addImage(dataUrl, ext, labelX, labelY, labelD, labelD);
      pdf.restoreGraphicsState();
      
      // Ring border around circular label
      pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
      pdf.setLineWidth(0.5);
      pdf.circle(W / 2, labelY + labelD / 2, labelD / 2, "D");
    } catch (err) {
      console.error("Failed to render label image:", err);
      pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
      pdf.circle(W / 2, labelY + labelD / 2, labelD / 2, "F");
    }
  } else {
    pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
    pdf.circle(W / 2, labelY + labelD / 2, labelD / 2, "F");
  }

  // Label caption
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(mut[0], mut[1], mut[2]);
  }
  pdf.text("Identité Visuelle Produit", W / 2, labelY + labelD + 4, { align: "center" });

  // Expanded Brand Palette (replacing Voiceover section)
  let y2 = labelY + labelD + 12; 

  const sectionTitle = (title: string, yPos: number) => {
    const accentColor = getContrastColor(primaryHex, isPdfDark);
    pdf.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    pdf.rect(16, yPos, 3, 8, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    }
    pdf.text(title, 22, yPos + 6);
    return yPos + 14;
  };

  y2 = sectionTitle("PALETTE DE COULEURS DE LA MARQUE", y2);

  const paletteCount = brand.brandDNA.palette.length;
  const pCardW = 32;
  const pCardH = 40;
  const pCardGap = 4;
  const totalWidth = (paletteCount * pCardW) + ((paletteCount - 1) * pCardGap);
  const startX = (W - totalWidth) / 2;

  brand.brandDNA.palette.forEach((color, i) => {
    const cx = startX + (i * (pCardW + pCardGap));
    
    // Card background & border
    pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
    pdf.roundedRect(cx, y2, pCardW, pCardH, 3, 3, "F");
    pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
    pdf.roundedRect(cx, y2, pCardW, pCardH, 3, 3, "D");

    // Color swatch inside card
    const swatchPad = 3;
    const [cr, cg, cb] = hexToRgb(color.hex);
    pdf.setFillColor(cr, cg, cb);
    pdf.roundedRect(cx + swatchPad, y2 + swatchPad, pCardW - (swatchPad * 2), 22, 2, 2, "F");

    // Text inside card
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(17, 17, 17); // #111111
    }
    const nameText = color.name.length > 12 ? color.name.slice(0, 12) + "..." : color.name;
    pdf.text(nameText, cx + swatchPad, y2 + 29);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(mut[0], mut[1], mut[2]);
    }
    pdf.text(color.hex.toUpperCase(), cx + swatchPad, y2 + 35);
  });
  y2 += pCardH + 8;

  // SOCIAL SCRIPT section
  y2 = sectionTitle("SCRIPT RÉSEAUX SOCIAUX", y2);

  // Opening
  pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  pdf.roundedRect(16, y2, W - 32, 18, 3, 3, "F");
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.roundedRect(16, y2, W - 32, 18, 3, 3, "D");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  }
  pdf.text("SCÈNE D'OUVERTURE", 22, y2 + 5.5);
  
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(51, 51, 51); // #333333
  }
  const openingLines = pdf.splitTextToSize(brand.socialScript.opening, W - 44);
  pdf.text(openingLines.slice(0, 2), 22, y2 + 11);
  y2 += 22;

  // Gestures
  pdf.setFillColor(cardBg[0], cardBg[1], cardBg[2]);
  pdf.roundedRect(16, y2, W - 32, 24, 3, 3, "F");
  pdf.setDrawColor(cardBorder[0], cardBorder[1], cardBorder[2]);
  pdf.roundedRect(16, y2, W - 32, 24, 3, 3, "D");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  }
  pdf.text("GESTES À FILMER", 22, y2 + 5.5);
  
  brand.socialScript.gestures.slice(0, 3).forEach((g, i) => {
    pdf.setFillColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
    pdf.circle(23, y2 + 11.5 + i * 5, 0.8, "F");

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(51, 51, 51); // #333333
    }
    pdf.text(g.slice(0, 75), 26, y2 + 13 + i * 5);
  });
  y2 += 28;

  // Hashtags
  y2 = sectionTitle("HASHTAGS SOUSS-MASSA", y2);
  let hx = 16;
  let hy = y2;
  brand.socialScript.hashtags.forEach((tag) => {
    const tw = pdf.getTextWidth(tag) + 6;
    if (hx + tw > W - 16) { hx = 16; hy += 8; }
    
    const tagBgColor = getContrastColor(primaryHex, isPdfDark);
    pdf.setFillColor(tagBgColor[0], tagBgColor[1], tagBgColor[2]);
    pdf.setGState(pdf.GState({ opacity: 0.1 }));
    pdf.roundedRect(hx, hy, tw, 6, 1.5, 1.5, "F");
    pdf.setGState(pdf.GState({ opacity: 1 }));

    pdf.setFontSize(7);
    if (isPdfDark) {
      pdf.setTextColor(255, 255, 255);
    } else {
      pdf.setTextColor(tagBgColor[0], tagBgColor[1], tagBgColor[2]);
    }
    pdf.text(tag, hx + 3, hy + 4.2);
    hx += tw + 3;
  });
  y2 = hy + 12;

  // Mood words if available
  const moodWords = (brand as any).moodWords || [];
  if (moodWords.length > 0) {
    y2 = sectionTitle("UNIVERS DE MARQUE", y2);
    moodWords.forEach((word: string, i: number) => {
      const hex = i % 2 === 0 ? primaryHex : secondaryHex;
      const [cr, cg, cb] = hexToRgb(hex);
      const chipTextColor = getContrastColor(hex, isPdfDark);
      
      pdf.setFillColor(cr, cg, cb);
      pdf.setGState(pdf.GState({ opacity: 0.1 }));
      pdf.roundedRect(16 + i * 44, y2, 40, 10, 2, 2, "F");
      pdf.setGState(pdf.GState({ opacity: 1 }));

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      if (isPdfDark) {
        pdf.setTextColor(255, 255, 255);
      } else {
        pdf.setTextColor(chipTextColor[0], chipTextColor[1], chipTextColor[2]);
      }
      pdf.text(word.slice(0, 15), 16 + i * 44 + 4, y2 + 6.5);
    });
    y2 += 20;
  }

  // Footer p2
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(mut[0], mut[1], mut[2]);
  }
  pdf.text("STUDIO CRÉATIF — SOUSS-MASSA AI BRAND GENERATOR", 16, H - 10);
  
  if (isPdfDark) {
    pdf.setTextColor(255, 255, 255);
  } else {
    pdf.setTextColor(primaryAccent[0], primaryAccent[1], primaryAccent[2]);
  }
  pdf.text("02", W - 16, H - 10, { align: "right" });

  return pdf.output("blob");
}