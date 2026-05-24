"use client";

import { useStudioStore } from "../store/useStudioStore";
import { Check } from "lucide-react";

export default function StepProgress() {
  const { currentStep, maxStepReached, setStep } = useStudioStore();
  const steps = [1, 2, 3, 4, 5, 6];

  return (
    <div className="flex items-center gap-2">
      {steps.map((step) => {
        const isCompleted = step < currentStep;
        const isActive = step === currentStep;
        const isSelectable = step <= maxStepReached;

        return (
          <button
            key={step}
            disabled={!isSelectable}
            onClick={() => setStep(step)}
            className={`flex items-center justify-center w-8 h-8 rounded-full border text-xs font-medium transition-all ${
              isCompleted
                ? "bg-primary-500 border-primary-500 text-white"
                : isActive
                ? "border-primary-500 text-primary-500 font-semibold"
                : "border-border-default text-text-tertiary"
            } ${isSelectable ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
          >
            {isCompleted ? <Check size={12} /> : step}
          </button>
        );
      })}
    </div>
  );
}
