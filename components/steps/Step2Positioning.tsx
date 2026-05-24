"use client";

import { useStudioStore } from "../../store/useStudioStore";
import axios from "axios";

export default function Step2Positioning() {
  const {
    selectedPositioning,
    setSelectedPositioning,
    selectedSector,
    selectedKeywords,
    briefText,
    isGenerating,
    setIsGenerating,
    setGeneratedBrand,
    setError,
    nextStep,
    prevStep,
  } = useStudioStore();

  const handleGenerate = async () => {
    if (!selectedPositioning) {
      alert("Veuillez choisir un positionnement");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await axios.post("/api/generate", {
        sector: selectedSector,
        keywords: selectedKeywords,
        positioning: selectedPositioning,
        brief: briefText,
      });

      setGeneratedBrand(response.data);
      nextStep(); // Progress to Step 3 (BrandDNA)
    } catch (err: any) {
      console.error(err);
      setError("La génération a échoué. Veuillez réessayer.");
    } finally {
      setIsGenerating(false);
    }
  };

  const options = [
    {
      id: "premium" as const,
      emoji: "✨",
      title: "Haut de Gamme (Premium)",
      description: "Des designs minimalistes épurés, des typographies fines et une aura de prestige et de luxe.",
    },
    {
      id: "authentic" as const,
      emoji: "🏺",
      title: "Artisanal / Authentique",
      description: "Ancré dans le patrimoine, valorisant les coopératives, le savoir-faire manuel et les textures brutes.",
    },
    {
      id: "eco-chic" as const,
      emoji: "🌿",
      title: "Éco-Chic",
      description: "Alliance de durabilité écologique, de teintes naturelles et d'un modernisme respectueux de la terre.",
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto py-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-wider text-primary-500">Étape 02</span>
        <h2 className="text-3xl font-display font-semibold mt-1">Positionnement de Marque</h2>
        <p className="text-text-secondary text-sm mt-1">Comment souhaitez-vous positionner votre marque sur le marché ?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((opt) => {
          const isSelected = selectedPositioning === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => setSelectedPositioning(opt.id)}
              className={`positioning-card flex flex-col justify-between ${
                isSelected ? "selected" : ""
              }`}
            >
              <div className="text-4xl">{opt.emoji}</div>
              <div className="flex flex-col gap-1 mt-4">
                <h3 className="font-display font-semibold text-lg text-text-primary">{opt.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{opt.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-6">
        <button onClick={prevStep} className="btn-secondary">
          Retour
        </button>
        <button
          onClick={handleGenerate}
          disabled={!selectedPositioning || isGenerating}
          className="btn-primary"
        >
          {isGenerating ? "Création en cours..." : "Générer la marque"}
        </button>
      </div>
    </div>
  );
}
