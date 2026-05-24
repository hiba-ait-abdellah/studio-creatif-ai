"use client";

import { useStudioStore } from "../../store/useStudioStore";

export default function Step5SocialScript() {
  const { generatedBrand, nextStep, prevStep } = useStudioStore();

  if (!generatedBrand) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Aucune marque n'a encore été générée. Veuillez revenir en arrière.</p>
        <button onClick={prevStep} className="btn-secondary mt-4">Retour</button>
      </div>
    );
  }

  const { socialScript } = generatedBrand;

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 05</span>
        <h2 className="text-3xl font-display font-semibold mt-1">Script de Lancement Social</h2>
        <p className="text-text-secondary text-sm mt-1">Votre script vidéo optimisé pour TikTok / Instagram Reels.</p>
      </div>

      <div className="flex flex-col gap-4 bg-bg-surface p-6 rounded-xl border border-border-subtle">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Scène d'Ouverture</h3>
          <p className="text-sm text-text-primary bg-bg-base p-3 rounded-lg border border-border-subtle">
            {socialScript.opening}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Gestes Recommandés</h3>
          <ul className="flex flex-col gap-2">
            {socialScript.gestures.map((gesture, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                {gesture}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Voix Off (Darija/Français)</h3>
          <p className="text-sm text-text-primary bg-bg-base p-3 rounded-lg border border-border-subtle italic">
            "{socialScript.voiceover}"
          </p>
        </div>

        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">Hashtags Suggérés</h3>
          <div className="flex flex-wrap gap-1.5">
            {socialScript.hashtags.map((tag, idx) => (
              <span key={idx} className="text-xs text-primary-600 font-mono">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button onClick={prevStep} className="btn-secondary">
          Retour
        </button>
        <button onClick={nextStep} className="btn-primary">
          Continuer vers l'Export
        </button>
      </div>
    </div>
  );
}
