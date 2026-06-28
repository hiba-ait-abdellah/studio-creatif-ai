import { ImageWithFallback } from "./ImageWithFallback";

interface NavbarProps {
  onStart: () => void;
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

export default function Navbar({
  onStart,
  onScrollToHero,
  onScrollToFeatures,
  onScrollToFooter,
  onOpenContact,
  activeSection,
}: NavbarProps) {
  return (
    <nav 
      className="w-full bg-black border-b border-white/[0.08] h-[5.8rem] flex items-center sticky top-0 z-50 px-6 md:px-10"
      data-name="Navbar"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo and ODC Lab Badge */}
        <div className="flex items-center gap-4 shrink-0">
          <div 
            onClick={onScrollToHero}
            className="h-[3.8rem] w-[11.2rem] relative cursor-pointer overflow-hidden" 
            data-name="Component 1"
          >
            <ImageWithFallback
              src="/landing/image-3.png"
              alt="Le Studio Créatif — ODC IA Lab"
              className="size-full object-contain object-left"
            />
          </div>
        </div>

        {/* Center Navigation Links (Hidden on small screens) */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 font-sans font-medium text-[0.9375rem] text-white/80">
          <button 
            onClick={onScrollToHero}
            className={`cursor-pointer transition-colors hover:text-[#ff7900] ${
              activeSection === "services" ? "text-[#ff7900] font-bold" : ""
            }`}
          >
            Services
          </button>
          <button 
            onClick={onScrollToFeatures}
            className={`cursor-pointer transition-colors hover:text-[#ff7900] ${
              activeSection === "fonctionnalites" ? "text-[#ff7900] font-bold" : ""
            }`}
          >
            Fonctionnalités
          </button>
          <button 
            onClick={onScrollToFooter}
            className={`cursor-pointer transition-colors hover:text-[#ff7900] ${
              activeSection === "a_propos" ? "text-[#ff7900] font-bold" : ""
            }`}
          >
            À propos
          </button>
          <button 
            onClick={onOpenContact}
            className="cursor-pointer transition-colors hover:text-[#ff7900]"
          >
            Contact
          </button>
        </div>

        {/* Right Action Button */}
        <div className="flex items-center shrink-0">
          <button 
            onClick={onStart}
            className="bg-[#ff7900] hover:bg-[#e06c00] h-[2.4rem] px-5 sm:px-6 rounded-full hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shadow-[0_4px_12px_rgba(255,121,0,0.3)] flex items-center justify-center font-sans font-semibold text-[0.875rem] text-white cursor-pointer whitespace-nowrap"
          >
            Commencer maintenant
          </button>
        </div>
      </div>
    </nav>
  );
}
