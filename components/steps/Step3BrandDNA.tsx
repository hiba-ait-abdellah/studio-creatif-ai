"use client";

import { useStudioStore } from "../../store/useStudioStore";

export default function Step3BrandDNA() {
  const { generatedBrand, nextStep, prevStep } = useStudioStore();

  if (!generatedBrand) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Aucune marque n'a encore été générée. Veuillez revenir en arrière.</p>
        <button onClick={prevStep} className="btn-secondary mt-4">Retour</button>
      </div>
    );
  }

  const { brandDNA } = generatedBrand;

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 03</span>
        <h2 className="text-3xl font-display font-semibold mt-1">ADN de la Marque</h2>
        <p className="text-text-secondary text-sm mt-1">Découvrez la personnalité de votre marque générée par l'IA.</p>
      </div>

      <div className="flex flex-col gap-4 bg-bg-surface p-6 rounded-xl border border-border-subtle">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Nom Proposé</h3>
          <p className="text-2xl font-display font-bold text-text-primary capitalize">{generatedBrand.id.replace("-", " ")}</p>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Ton de Voix</h3>
          <p className="text-sm text-text-primary italic">« {brandDNA.tone} »</p>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Slogans suggérés</h3>
          <ul className="flex flex-col gap-2">
            {brandDNA.slogans.map((slogan, idx) => (
              <li key={idx} className="text-sm text-text-primary pl-3 border-l-2 border-primary-500">
                "{slogan}"
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-3">Palette de Couleurs</h3>
          <div className="flex gap-4">
            {brandDNA.palette.map((color, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className="w-12 h-12 rounded-full border border-border-subtle shadow-sm hover:scale-110 transition-transform"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
                <span className="text-xs text-text-secondary font-medium">{color.name}</span>
                <span className="text-[10px] text-text-tertiary font-mono">{color.hex}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button onClick={prevStep} className="btn-secondary">
          Retour
        </button>
        <button onClick={nextStep} className="btn-primary">
          Continuer vers le Studio Visuel
        </button>
      </div>
    </div>
  );
}
