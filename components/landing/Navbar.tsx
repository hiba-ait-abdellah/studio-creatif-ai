import { svgNavbarPaths as svgPaths } from "./svg-navbar";
import { ImageWithFallback } from "./ImageWithFallback";

interface NavbarProps {
  onStart: () => void;
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

function Image2Vectorized() {
  return (
    <div className="absolute left-[-12.57px] size-[95.487px] top-[-12.57px]" data-name="image 2 [Vectorized]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 95.4871 95.4871">
        <g id="image 2 [Vectorized]">
          <path d={svgPaths.p216e0500} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1f9a0d00} fill="var(--fill-0, #FF7900)" id="Vector_2" />
          <path d={svgPaths.p3a69bf80} fill="var(--fill-0, #FF7900)" id="Vector_3" />
          <path d={svgPaths.p22580a80} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.pa50b100} fill="var(--fill-0, #FF7900)" id="Vector_5" />
          <path d={svgPaths.p36ac3080} fill="var(--fill-0, #FF7900)" id="Vector_6" />
          <path d={svgPaths.p33538100} fill="var(--fill-0, #FF7900)" id="Vector_7" />
          <path d={svgPaths.p3e21b3f0} fill="var(--fill-0, #FF7900)" id="Vector_8" />
          <path d={svgPaths.p33c74a00} fill="var(--fill-0, #FF7900)" id="Vector_9" />
          <path d={svgPaths.p22580a80} fill="var(--fill-0, #FF7900)" id="Vector_10" />
          <path d={svgPaths.p28d8ab00} fill="var(--fill-0, #FF7900)" id="Vector_11" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-[-0.01px] overflow-clip rounded-[38.022px] size-[70.548px] top-0">
      <Image2Vectorized />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[-0.01px] top-0">
      <Frame />
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:75_Bold',sans-serif] leading-[16.458px] left-[12.56px] not-italic text-[18.47px] text-white top-[1.73px] w-[118.181px]">Le Studio Créatif</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[-0.05px] top-0">
      <Group />
      <div className="-translate-y-1/2 absolute bg-white h-[34.282px] left-[11.46px] top-[calc(50%-0.04px)] w-[0.361px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[78.35px] top-[48.36px]">
      <p className="[word-break:break-word] absolute font-['Helvetica_Neue:75_Bold',sans-serif] leading-[10.628px] left-[12.57px] not-italic text-[#ff7900] text-[10.62px] top-[7.76px] whitespace-nowrap">ODC IA Lab</p>
      <div className="absolute bg-gradient-to-r from-[rgba(255,121,0,0)] h-[0.722px] left-[22.65px] rounded-[44.977px] to-[#ff7900] top-[8.74px] w-[32.297px]" />
    </div>
  );
}

interface Group3Props {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

function Group3({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact, activeSection }: Group3Props) {
  return (
    <div className="[word-break:break-word] absolute contents font-['Helvetica_Neue:65_Medium',sans-serif] leading-[0] left-[450px] not-italic text-[18.879px] text-white top-[36.77px] whitespace-nowrap">
      <div 
        onClick={onScrollToHero}
        className={`-translate-y-1/2 absolute flex flex-col justify-center left-[450px] top-[49.27px] cursor-pointer transition-colors hover:text-[#ff7900] ${
          activeSection === "services" ? "text-[#ff7900] font-bold" : "text-white"
        }`}
      >
        <p className="leading-[normal] text-[16px]">Services</p>
      </div>
      <div 
        onClick={onScrollToFeatures}
        className={`-translate-y-1/2 absolute flex flex-col justify-center left-[570px] top-[49.27px] cursor-pointer transition-colors hover:text-[#ff7900] ${
          activeSection === "fonctionnalites" ? "text-[#ff7900] font-bold" : "text-white"
        }`}
      >
        <p className="leading-[normal] text-[16px]">Fonctionnalités</p>
      </div>
      <div 
        onClick={onScrollToFooter}
        className={`-translate-y-1/2 absolute flex flex-col justify-center left-[750px] top-[49.27px] cursor-pointer transition-colors hover:text-[#ff7900] ${
          activeSection === "a_propos" ? "text-[#ff7900] font-bold" : "text-white"
        }`}
      >
        <p className="leading-[normal] text-[16px]">À propos</p>
      </div>
      <div 
        onClick={onOpenContact}
        className="-translate-y-1/2 absolute flex flex-col justify-center left-[890px] top-[49.27px] cursor-pointer transition-colors hover:text-[#ff7900] text-white"
      >
        <p className="leading-[normal] text-[16px]">Contact</p>
      </div>
    </div>
  );
}

interface DesktopProps {
  onStart: () => void;
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

function Desktop({ onStart, onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact, activeSection }: DesktopProps) {
  return (
    <div className="bg-black h-[105.338px] relative shrink-0 w-full" data-name="Desktop - 7">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[70.574px] left-[calc(50%-539.6px)] overflow-clip top-[calc(50%+2.49px)] w-[206.378px]" data-name="Component 1">
          <ImageWithFallback
            src="/landing/image-3.png"
            alt="Le Studio Créatif — ODC IA Lab"
            className="size-full object-contain object-left"
          />
        </div>
        <Group3 
          onScrollToHero={onScrollToHero}
          onScrollToFeatures={onScrollToFeatures} 
          onScrollToFooter={onScrollToFooter} 
          onOpenContact={onOpenContact} 
          activeSection={activeSection}
        />
        <div 
          onClick={onStart}
          className="absolute bg-[#ff7900] h-[42px] left-[1147px] rounded-[103.97px] top-[28px] w-[226px] cursor-pointer hover:scale-[1.03] transition-transform duration-200 shadow-[0_4px_12px_rgba(255,121,0,0.3)] flex items-center justify-center font-['Helvetica_Neue:65_Medium',sans-serif] text-[16px] text-white"
        >
          Commencer maintenant
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ onStart, onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact, activeSection }: NavbarProps) {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.352px] relative size-full" data-name="Navbar">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0)] border-b-[1.352px] border-solid inset-0 pointer-events-none" />
      <Desktop 
        onStart={onStart} 
        onScrollToHero={onScrollToHero}
        onScrollToFeatures={onScrollToFeatures} 
        onScrollToFooter={onScrollToFooter} 
        onOpenContact={onOpenContact} 
        activeSection={activeSection}
      />
    </div>
  );
}
