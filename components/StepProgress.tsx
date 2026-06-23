"use client";

import { useStudioStore } from "../store/useStudioStore";

export default function StepProgress() {
  const { currentStep, maxStepReached, setStep } = useStudioStore();
  const steps = [1, 2, 3, 4, 5, 6];

  return (
    <div className="flex items-center gap-2" id="step-progress-dashes">
      {steps.map((step) => {
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;
        const isSelectable = step <= maxStepReached;

        return (
          <button
            key={step}
            disabled={!isSelectable}
            onClick={() => setStep(step)}
            className={`h-1 rounded-full transition-all duration-300 ease-in-out ${
              isActive
                ? "w-8 bg-brand shadow-[0_0_8px_rgba(249,115,22,0.6)]"
                : isCompleted
                ? "w-4 bg-brand/50"
                : "w-2 bg-border-default hover:bg-border-strong"
            } ${isSelectable ? "cursor-pointer" : "cursor-not-allowed opacity-40"}`}
            title={`Étape ${step}`}
          />
        );
      })}
    </div>
  );
}

