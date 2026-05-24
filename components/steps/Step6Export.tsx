"use client";

import { useStudioStore } from "../../store/useStudioStore";
import { generateBrandPDF } from "../../lib/pdfGenerator";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";

export default function Step6Export() {
  const { generatedBrand, prevStep, resetAll } = useStudioStore();
  const [isExporting, setIsExporting] = useState(false);

  if (!generatedBrand) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Aucune marque n'a encore été générée. Veuillez revenir en arrière.</p>
        <button onClick={prevStep} className="btn-secondary mt-4">Retour</button>
      </div>
    );
  }

  const handleDownloadPDF = async () => {
    setIsExporting(true);
    try {
      // Typically we render an export-specific DOM container, but for this skeleton we target the document body
      // or fall back to the text rendering in pdfGenerator.ts
      const pdfBlob = await generateBrandPDF(generatedBrand, "export-container");
      const url = URL.createObjectURL(pdfBlob);
      
      const a = document.createElement("a");
      a.href = url;
      a.download = `brandbook-${generatedBrand.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export PDF failed:", err);
      alert("Échec du téléchargement du PDF.");
    } finally {
      setIsExporting(false);
    }
  };

  const shareUrl = `http://localhost:3000/share/${generatedBrand.id}`;

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 06</span>
        <h2 className="text-3xl font-display font-semibold mt-1">Exportation & Partage</h2>
        <p className="text-text-secondary text-sm mt-1">Téléchargez vos livrables de marque et partagez-les en un clic.</p>
      </div>

      {/* Container that we will render to PDF */}
      <div id="export-container" className="bg-bg-surface p-6 rounded-xl border border-border-subtle flex flex-col gap-6">
        <div className="border-b border-border-subtle pb-4 flex justify-between items-start">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary">Brand Book</h3>
            <p className="text-xl font-display font-bold text-text-primary capitalize">{generatedBrand.id.replace("-", " ")}</p>
          </div>
          <span className="text-[10px] bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-mono font-medium">Souss-Massa AI</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs text-text-tertiary block font-mono">SECTEUR</span>
            <span className="text-text-primary capitalize font-medium">{generatedBrand.sector}</span>
          </div>
          <div>
            <span className="text-xs text-text-tertiary block font-mono">POSITIONNEMENT</span>
            <span className="text-text-primary capitalize font-medium">{generatedBrand.positioning}</span>
          </div>
        </div>

        <div>
          <span className="text-xs text-text-tertiary block font-mono mb-1">SLOGAN PRINCIPAL</span>
          <p className="text-text-primary italic">« {generatedBrand.brandDNA.slogans[0]} »</p>
        </div>

        <div className="flex gap-4 items-center border-t border-border-subtle pt-6">
          <div className="p-2 bg-white rounded-lg">
            <QRCodeSVG value={shareUrl} size={100} />
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold text-text-primary">Partage Mobile</h4>
            <p className="text-xs text-text-secondary leading-relaxed">Scannez ce QR Code pour afficher et modifier la marque sur votre smartphone.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <button
          onClick={handleDownloadPDF}
          disabled={isExporting}
          className="btn-primary w-full"
        >
          {isExporting ? "Génération du PDF..." : "Télécharger le Brand Book (PDF)"}
        </button>
        
        <div className="flex gap-2 w-full">
          <button onClick={prevStep} className="btn-secondary flex-1">
            Retour
          </button>
          <button onClick={resetAll} className="btn-ghost flex-1 text-center border border-transparent">
            Recommencer
          </button>
        </div>
      </div>
    </div>
  );
}
