"use client";

import { useStudioStore } from "../../store/useStudioStore";

export default function Step1Brief() {
  const {
    briefText,
    setBriefText,
    selectedSector,
    setSelectedSector,
    selectedKeywords,
    toggleKeyword,
    nextStep,
  } = useStudioStore();

  const handleNext = () => {
    if (!selectedSector) {
      alert("Veuillez sélectionner un secteur");
      return;
    }
    nextStep();
  };

  const sectors = ["cosmétique", "épicerie fine", "artisanat", "mode", "agriculture", "tourisme", "boisson"];
  const popularKeywords = ["argan", "huile", "bio", "safran", "miel", "argent", "tapis", "laine", "terroir"];

  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 01</span>
        <h2 className="text-3xl font-display font-semibold mt-1">Brief Express</h2>
        <p className="text-text-secondary text-sm mt-1">Décrivez votre idée brute ou parlez à voix haute pour générer votre identité.</p>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">Secteur d'activité</label>
          <div className="flex flex-wrap gap-2">
            {sectors.map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selectedSector === sec
                    ? "bg-primary-500 border-primary-500 text-white"
                    : "border-border-default hover:border-brand-text text-text-primary"
                }`}
              >
                {sec.charAt(0).toUpperCase() + sec.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">Votre Brief</label>
          <textarea
            value={briefText}
            onChange={(e) => setBriefText(e.target.value)}
            placeholder="Ex: Je souhaite lancer une marque d'huile d'argan bio premium, pressée à froid à Taroudant..."
            className="w-full min-h-[100px] p-3 rounded-lg border border-border-default bg-bg-surface text-text-primary text-sm focus:border-primary-500 outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">Mots-clés suggérés</label>
          <div className="flex flex-wrap gap-2">
            {popularKeywords.map((kw) => {
              const isSelected = selectedKeywords.includes(kw);
              return (
                <button
                  key={kw}
                  onClick={() => toggleKeyword(kw)}
                  className={`px-3 py-1 rounded-full text-xs transition-all ${
                    isSelected
                      ? "bg-primary-100 border-primary-500 text-primary-700 font-medium"
                      : "bg-bg-surface border border-border-default text-text-secondary hover:text-text-primary"
                  }`}
                >
                  #{kw}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button onClick={handleNext} className="btn-primary">
          Continuer
        </button>
      </div>
    </div>
  );
}
