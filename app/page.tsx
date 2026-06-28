"use client";

import { useStudioStore } from "../store/useStudioStore";
import TimerBar from "../components/TimerBar";
import StepProgress from "../components/StepProgress";
import ThemeToggle from "../components/ThemeToggle";
import InteractiveGuide from "../components/InteractiveGuide";
import GuideAvatar from "../components/GuideAvatar";

// Steps imports
import Step1Brief from "../components/steps/Step1Brief";
import Step2Positioning from "../components/steps/Step2Positioning";
import Step3BrandDNA from "../components/steps/Step3BrandDNA";
import Step4VisualStudio from "../components/steps/Step4VisualStudio";
import Step5SocialScript from "../components/steps/Step5SocialScript";
import Step6Export from "../components/steps/Step6Export";

export default function Home() {
  const { currentStep, isGuideEnabled, setGuideEnabled, hasStarted, resetAll } = useStudioStore();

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
      {hasStarted && <TimerBar />}

      {/* Header */}
      {hasStarted && (
        <header className="border-b border-border-subtle py-1.5 md:py-2 px-4 md:px-6 bg-bg-surface/50 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
          <div className="flex items-center">
            <div 
              onClick={resetAll}
              className="relative h-12 sm:h-16 flex items-center transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              <img
                src="/logo-dark.png"
                alt="Le Studio Créatif"
                className="h-12 sm:h-16 w-auto object-contain hidden dark:block filter drop-shadow-[0_0_0.5px_rgba(255,255,255,0.35)]"
              />
              <img
                src="/logo-light.png"
                alt="Le Studio Créatif"
                className="h-12 sm:h-16 w-auto object-contain block dark:hidden filter drop-shadow-[0_0_0.5px_rgba(20,18,16,0.35)]"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <StepProgress />
            
            <button
              onClick={() => setGuideEnabled(!isGuideEnabled)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border shadow-sm"
              style={{
                borderColor: isGuideEnabled ? "var(--brand)" : "var(--border-default)",
                background: isGuideEnabled ? "var(--brand-subtle)" : "var(--bg-surface)",
                color: isGuideEnabled ? "var(--brand)" : "var(--text-secondary)",
              }}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isGuideEnabled ? "bg-brand animate-pulse" : "bg-text-tertiary"}`} />
              {isGuideEnabled ? "Guide activé" : "Utiliser le Guide"}
            </button>

            <ThemeToggle />
          </div>
        </header>
      )}

      {/* Main Wizard Content */}
      <main className={hasStarted ? "flex-1 flex flex-col justify-center items-center px-4 py-8 max-w-5xl w-full mx-auto" : "flex-1 flex flex-col w-full"}>
        {renderActiveStep()}
      </main>

      {/* Interactive Guide Overlay */}
      <InteractiveGuide />
      <GuideAvatar />

      {/* Footer */}
      {hasStarted && (
        <footer className="border-t border-border-subtle py-4 px-6 text-center text-xs text-text-tertiary">
          Studio Créatif — Souss-Massa AI Brand Generator &copy; {new Date().getFullYear()}
        </footer>
      )}
    </div>
  );
}
