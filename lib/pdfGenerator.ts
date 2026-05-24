import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { GeneratedBrand } from "../store/useStudioStore";

export async function generateBrandPDF(brand: GeneratedBrand, elementId: string): Promise<Blob> {
  const element = document.getElementById(elementId);
  
  if (!element) {
    throw new Error(`Element with id ${elementId} not found`);
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#0A0907", // Default to dark mode background style
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, "JPEG", 0, 0, canvas.width, canvas.height);
    return pdf.output("blob");
  } catch (error) {
    console.error("PDF generation failed, falling back to pure text PDF:", error);
    
    // Fallback: create a text-based PDF directly using jsPDF APIs
    const pdf = new jsPDF();
    let y = 20;

    pdf.setFontSize(22);
    pdf.text(`STUDIO CRÉATIF — BRAND BOOK`, 20, y);
    y += 15;

    pdf.setFontSize(16);
    pdf.text(`Brand Name: ${brand.id.toUpperCase()}`, 20, y);
    y += 10;
    
    pdf.setFontSize(12);
    pdf.text(`Sector: ${brand.sector}`, 20, y);
    y += 10;
    pdf.text(`Positioning: ${brand.positioning}`, 20, y);
    y += 15;

    pdf.setFontSize(14);
    pdf.text(`Brand Slogans:`, 20, y);
    y += 8;
    brand.brandDNA.slogans.forEach((slogan) => {
      pdf.setFontSize(11);
      pdf.text(`- "${slogan}"`, 25, y);
      y += 6;
    });
    
    y += 10;
    pdf.setFontSize(14);
    pdf.text(`Color Palette:`, 20, y);
    y += 8;
    brand.brandDNA.palette.forEach((color) => {
      pdf.setFontSize(11);
      pdf.text(`- ${color.name}: ${color.hex}`, 25, y);
      y += 6;
    });

    y += 10;
    pdf.setFontSize(14);
    pdf.text(`Social Media Script:`, 20, y);
    y += 8;
    pdf.setFontSize(11);
    pdf.text(`Opening: ${brand.socialScript.opening}`, 25, y);
    y += 8;
    pdf.text(`Voiceover: ${brand.socialScript.voiceover}`, 25, y);
    y += 8;
    pdf.text(`Hashtags: ${brand.socialScript.hashtags.join(" ")}`, 25, y);

    return pdf.output("blob");
  }
}
