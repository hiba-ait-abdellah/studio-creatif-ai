import { create } from "zustand";

export interface BrandDNA {
  slogans: string[];
  palette: Array<{ name: string; hex: string }>;
  tone: string;
  modelType: "bottle" | "jar";
}

export interface SocialScript {
  opening: string;
  gestures: string[];
  voiceover: string;
  hashtags: string[];
}

export interface GeneratedBrand {
  id: string;
  sector: string;
  keywords: string[];
  positioning: string;
  brandDNA: BrandDNA;
  posterImageUrl: string;
  labelImageUrl: string;
  socialScript: SocialScript;
}

interface StudioState {
  // Navigation & Step tracking
  currentStep: number;
  maxStepReached: number;
  
  // Step 1: Brief inputs
  briefText: string;
  briefAudioUrl: string | null;
  selectedSector: string;
  selectedKeywords: string[];
  
  // Step 2: Positioning choice
  selectedPositioning: "premium" | "authentic" | "eco-chic" | null;
  
  // Timer state (180 seconds total)
  timeLeft: number; // in seconds
  isTimerRunning: boolean;
  
  // Generation & AI Results
  isGenerating: boolean;
  generatedBrand: GeneratedBrand | null;
  error: string | null;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  
  setBriefText: (text: string) => void;
  setBriefAudioUrl: (url: string | null) => void;
  setSelectedSector: (sector: string) => void;
  setSelectedKeywords: (keywords: string[]) => void;
  toggleKeyword: (keyword: string) => void;
  setSelectedPositioning: (positioning: "premium" | "authentic" | "eco-chic" | null) => void;
  
  // Timer actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
  
  // Generation Actions
  setIsGenerating: (isGenerating: boolean) => void;
  setGeneratedBrand: (brand: GeneratedBrand | null) => void;
  setError: (error: string | null) => void;
  
  resetAll: () => void;
}

const INITIAL_STATE = {
  currentStep: 1,
  maxStepReached: 1,
  briefText: "",
  briefAudioUrl: null,
  selectedSector: "",
  selectedKeywords: [],
  selectedPositioning: null,
  timeLeft: 180,
  isTimerRunning: false,
  isGenerating: false,
  generatedBrand: null,
  error: null,
};

export const useStudioStore = create<StudioState>((set) => ({
  ...INITIAL_STATE,

  setStep: (step) =>
    set((state) => ({
      currentStep: step,
      maxStepReached: Math.max(state.maxStepReached, step),
    })),
    
  nextStep: () =>
    set((state) => {
      const next = Math.min(state.currentStep + 1, 6);
      return {
        currentStep: next,
        maxStepReached: Math.max(state.maxStepReached, next),
      };
    }),
    
  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 1),
    })),

  setBriefText: (briefText) => set({ briefText }),
  setBriefAudioUrl: (briefAudioUrl) => set({ briefAudioUrl }),
  setSelectedSector: (selectedSector) => set({ selectedSector }),
  setSelectedKeywords: (selectedKeywords) => set({ selectedKeywords }),
  
  toggleKeyword: (keyword) =>
    set((state) => {
      const exists = state.selectedKeywords.includes(keyword);
      const selectedKeywords = exists
        ? state.selectedKeywords.filter((k) => k !== keyword)
        : [...state.selectedKeywords, keyword];
      return { selectedKeywords };
    }),

  setSelectedPositioning: (selectedPositioning) => set({ selectedPositioning }),

  startTimer: () => set({ isTimerRunning: true }),
  pauseTimer: () => set({ isTimerRunning: false }),
  resetTimer: () => set({ timeLeft: 180, isTimerRunning: false }),
  tickTimer: () =>
    set((state) => {
      if (state.timeLeft <= 1) {
        return { timeLeft: 0, isTimerRunning: false };
      }
      return { timeLeft: state.timeLeft - 1 };
    }),

  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setGeneratedBrand: (generatedBrand) => set({ generatedBrand }),
  setError: (error) => set({ error }),

  resetAll: () => set(INITIAL_STATE),
}));
