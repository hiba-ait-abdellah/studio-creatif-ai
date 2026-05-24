"use client";

import { useStudioStore } from "../../store/useStudioStore";
import ThreeScene from "../ThreeScene";

export default function Step4VisualStudio() {
  const { generatedBrand, nextStep, prevStep } = useStudioStore();

  if (!generatedBrand) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Aucune marque n'a encore été générée. Veuillez revenir en arrière.</p>
        <button onClick={prevStep} className="btn-secondary mt-4">Retour</button>
      </div>
    );
  }

  const { brandDNA, labelImageUrl, posterImageUrl } = generatedBrand;

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 04</span>
        <h2 className="text-3xl font-display font-semibold mt-1">Studio Visuel 3D</h2>
        <p className="text-text-secondary text-sm mt-1">Visualisez votre packaging en 3D et les créations graphiques de votre marque.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Side: 3D Model Rendering */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 flex flex-col items-center">
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2 self-start">Visualisation 3D</h3>
          <div className="w-full bg-neutral-900 rounded-lg overflow-hidden flex items-center justify-center">
            <ThreeScene
              modelType={brandDNA.modelType}
              labelUrl={labelImageUrl}
              paletteColors={brandDNA.palette}
            />
          </div>
          <p className="text-[11px] text-text-tertiary mt-2">Faites glisser pour faire pivoter le modèle. Utilisez la molette pour zoomer.</p>
        </div>

        {/* Right Side: Graphic assets */}
        <div className="flex flex-col gap-4">
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Visuel de Campagne</h3>
            <div className="w-full h-48 bg-neutral-800 rounded-lg flex items-center justify-center text-text-secondary relative overflow-hidden">
              <span className="text-xs font-mono">Image de Campagne ({posterImageUrl})</span>
            </div>
          </div>

          <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Étiquette Flacon/Pot</h3>
            <div className="w-full h-24 bg-neutral-800 rounded-lg flex items-center justify-center text-text-secondary relative overflow-hidden">
              <span className="text-xs font-mono">Design Étiquette ({labelImageUrl})</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button onClick={prevStep} className="btn-secondary">
          Retour
        </button>
        <button onClick={nextStep} className="btn-primary">
          Continuer vers le Script Social
        </button>
      </div>
    </div>
  );
}
