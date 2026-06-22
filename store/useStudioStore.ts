


import { create } from "zustand";

export interface BrandDNA {
  slogans: string[];
  palette: Array<{ name: string; hex: string }>;
  tone: string;
  modelType: "bottle" | "jar";
}

// export interface SocialScript {
//   opening: string;
//   gestures: string[];
//   voiceover: string;
//   hashtags: string[];
// }


// Update these specific interfaces
export interface Soundtrack {
  trackName: string;
  description: string; // e.g., "Minimalist Oud with Granular Synthesis"
  tempo: string;       // e.g., "Ritualistic (64 BPM)"
  texture: string;     // e.g., "Dusty, Warm, Amber"
  instruments: string[]; // e.g., ["Oud", "Analog Sub", "Wind Field Recording"]
}

export interface Cinematography {
  colorGrade: string; // e.g., "Deep Teal & Muted Gold"
  lens: string;       // e.g., "35mm Anamorphic"
  lighting: string;   // e.g., "Golden Hour Rembrandt"
}

export interface SocialScript {
  opening: string;
  gestures: string[];
  voiceover: string;
  hashtags: string[];
  // NEW FIELDS
  soundtrack: Soundtrack;
  cinematography: Cinematography;
}

// Ensure GeneratedBrand uses the updated SocialScript

// --- FIX: Added brandName, tagline, moodWords to match API response ---
export interface GeneratedBrand {
  id: string;
  brandName?: string;
  tagline?: string;
  moodWords?: string[];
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
  selectedPositioning: string | null;
  
  // --- NEW: To store the selected slogan ---
  selectedSlogan: string | null;
  
  // Timer state
  timeLeft: number; 
  isTimerRunning: boolean;
  tickTimer: () => void;
  customSectorLabel: string | null;
    setCustomSectorLabel: (label: string | null) => void; // 👈 ADD THIS

  // Generation & AI Results
  isGenerating: boolean;
  generatedBrand: GeneratedBrand | null;
  error: string | null;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  
  setBriefText: (text: string) => void;
  setSelectedSector: (sector: string) => void;
  toggleKeyword: (keyword: string) => void;
  setSelectedPositioning: (positioning: string | null) => void;
  
  // --- NEW: Action to set the slogan ---
  setSelectedSlogan: (slogan: string) => void;

  setIsGenerating: (isGenerating: boolean) => void;
  setGeneratedBrand: (brand: GeneratedBrand | null) => void;
  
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
  selectedSlogan: null, // Default to null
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
    set((state) => ({
      currentStep: Math.min(state.currentStep + 1, 6),
    })),

    
  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 1),
    })),

  setBriefText: (briefText) => set({ briefText }),
  setSelectedSector: (selectedSector) => set({ selectedSector }),
  
  toggleKeyword: (keyword) =>
    set((state) => {
      const exists = state.selectedKeywords.includes(keyword);
      return { 
        selectedKeywords: exists
          ? state.selectedKeywords.filter((k) => k !== keyword)
          : [...state.selectedKeywords, keyword]
      };
    }),
    customSectorLabel: null, // 👈 ADD THIS
  setCustomSectorLabel: (label) => set({ customSectorLabel: label }), 
  tickTimer: () => set((state) => ({ timeLeft: Math.max(state.timeLeft - 1, 0) })),

  setSelectedPositioning: (selectedPositioning) => set({ selectedPositioning }),
  
  // --- NEW: Slogan action implementation ---
  setSelectedSlogan: (slogan) => set({ selectedSlogan: slogan }),

  setIsGenerating: (isGenerating) => set({ isGenerating }),
  
  // --- FIX: When a new brand is set, also set the default selected slogan ---
  setGeneratedBrand: (generatedBrand) => set((state) => {
    if (generatedBrand) {
      const firstSlogan = generatedBrand.brandDNA.slogans[0] || null;
      return { generatedBrand, selectedSlogan: firstSlogan };
    }
    return { generatedBrand: null, selectedSlogan: null };
  }),

  resetAll: () => set(INITIAL_STATE),
}));