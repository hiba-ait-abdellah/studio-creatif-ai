"use client";

import { useStudioStore } from "../store/useStudioStore";
import TimerBar from "../components/TimerBar";
import StepProgress from "../components/StepProgress";
import ThemeToggle from "../components/ThemeToggle";

// Steps imports
import Step1Brief from "../components/steps/Step1Brief";
import Step2Positioning from "../components/steps/Step2Positioning";
import Step3BrandDNA from "../components/steps/Step3BrandDNA";
import Step4VisualStudio from "../components/steps/Step4VisualStudio";
import Step5SocialScript from "../components/steps/Step5SocialScript";
import Step6Export from "../components/steps/Step6Export";

export default function Home() {
  const { currentStep } = useStudioStore();

  const renderActiveStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Brief />;
      case 2:
        return <Step2Positioning />;
      case 3:
        return <Step3BrandDNA />;
      case 4:
        return <Step4VisualStudio />;
      case 5:
        return <Step5SocialScript />;
      case 6:
        return <Step6Export />;
      default:
        return <Step1Brief />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Timer Bar */}
      <TimerBar />

      {/* Header */}
      <header className="border-b border-border-subtle py-4 px-6 bg-bg-surface/50 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-display font-bold tracking-tight text-text-primary">
            Studio Créatif <span className="text-primary-500 text-sm font-sans font-normal ml-1">v1.0</span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <StepProgress />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Wizard Content */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 py-8 max-w-5xl w-full mx-auto">
        {renderActiveStep()}
      </main>

      {/* Footer */}
      <footer className="border-t border-border-subtle py-4 px-6 text-center text-xs text-text-tertiary">
        Studio Créatif — Souss-Massa AI Brand Generator &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
