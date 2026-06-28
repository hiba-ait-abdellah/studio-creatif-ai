import { svgFooterPaths as svgPaths } from "./svg-footer";

function ImageOrangeDigitalCenterLogo() {
  return (
    <div className="absolute h-[47.982px] left-0 top-0 w-[221.569px]" data-name="Image (Orange Digital Center Logo)">
      <img alt="Orange Digital Center Logo" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src="/landing/odc-logo.png" />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[47.982px] left-0 top-0 w-[352.014px]" data-name="Container">
      <ImageOrangeDigitalCenterLogo />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[115px] left-0 top-[47.98px] w-[352.014px]" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] left-0 not-italic text-[#9f9fa9] text-[14px] top-[24px] w-[353px]">{`Un hub d'innovation dédié au développement des compétences sur les nouveaux métiers du numérique, à l'emploi et à l'entrepreneuriat, présent dans 17 pays d'Afrique et du Moyen Orient.`}</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[44px] left-0 top-[162.98px] w-[352.014px]" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[14px] text-white top-[24px] whitespace-nowrap">Suivez nos actualités sur les réseaux sociaux</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[9.99px] size-[15.994px] top-[9.99px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9939 15.9939">
        <g clipPath="url(#clip0_2_325)" id="Icon">
          <path d={svgPaths.p2b40d080} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33282" />
        </g>
        <defs>
          <clipPath id="clip0_2_325">
            <rect fill="white" height="15.9939" width="15.9939" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LinkFacebook() {
  return (
    <a 
      href="https://www.facebook.com/orangemaroc/?locale=ar_AR&utm_source=chatgpt.com"
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bg-[#1877f2] left-0 rounded-[45372000px] size-[35.981px] top-[12px] block cursor-pointer transition-opacity hover:opacity-90"
      data-name="Link - Facebook"
    >
      <Icon />
    </a>
  );
}

function Container5() {
  return (
    <div className="absolute h-[47.981px] left-0 top-[206.98px] w-[352.014px]" data-name="Container">
      <LinkFacebook />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[254.93px] left-0 top-0 w-[352.014px]" data-name="Container">
      <Container4 />
      <Paragraph />
      <Paragraph1 />
      <Container5 />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[26px] left-[32px] top-0 w-[320.026px]" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[25.2px] left-0 not-italic text-[16.8px] text-white top-0 tracking-[-0.42px] whitespace-nowrap">Liens rapides</p>
    </div>
  );
}

interface ListProps {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

function List({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact }: ListProps) {
  return (
    <div className="absolute h-[151.921px] left-[32px] top-[26px] w-[320.026px]" data-name="List">
      <div 
        onClick={onScrollToHero} 
        className="absolute h-[23.98px] left-0 top-[20px] w-[320.026px] cursor-pointer group" 
        data-name="List Item"
      >
        <div className="absolute h-[20.008px] left-0 top-[1.35px] w-[163.024px]" data-name="Button">
          <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-px not-italic text-[#d4d4d8] group-hover:text-[#ff7900] text-[14px] top-[0.35px] tracking-[0.35px] whitespace-nowrap transition-colors">Services</p>
        </div>
      </div>
      <div 
        onClick={onScrollToFeatures} 
        className="absolute h-[35.98px] left-0 top-[43.98px] w-[320.026px] cursor-pointer group" 
        data-name="List Item:margin"
      >
        <div className="absolute h-[23.98px] left-0 top-[12px] w-[320.026px]" data-name="List Item">
          <div className="absolute h-[20.008px] left-0 top-[1.35px] w-[95.372px]" data-name="Button">
            <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-px not-italic text-[#d4d4d8] group-hover:text-[#ff7900] text-[14px] top-[0.35px] tracking-[0.35px] whitespace-nowrap transition-colors">Fonctionnalités</p>
          </div>
        </div>
      </div>
      <div 
        onClick={onScrollToFooter} 
        className="absolute h-[35.98px] left-0 top-[79.96px] w-[320.026px] cursor-pointer group" 
        data-name="List Item:margin"
      >
        <div className="absolute h-[23.98px] left-0 top-[12px] w-[320.026px]" data-name="List Item">
          <div className="absolute h-[20.008px] left-0 top-[1.35px] w-[112.612px]" data-name="Button">
            <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d4d4d8] group-hover:text-[#ff7900] text-[14px] top-[0.35px] tracking-[0.35px] whitespace-nowrap transition-colors">À propos</p>
          </div>
        </div>
      </div>
      <div 
        onClick={onOpenContact} 
        className="absolute h-[35.98px] left-0 top-[115.94px] w-[320.026px] cursor-pointer group" 
        data-name="List Item:margin"
      >
        <div className="absolute h-[23.98px] left-0 top-[12px] w-[320.026px]" data-name="List Item">
          <div className="absolute h-[20.008px] left-0 top-[1.35px] w-[93.682px]" data-name="Button">
            <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-px not-italic text-[#d4d4d8] group-hover:text-[#ff7900] text-[14px] top-[0.35px] tracking-[0.35px] whitespace-nowrap transition-colors">Contact</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Container6Props {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

function Container6({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact }: Container6Props) {
  return (
    <div className="absolute h-[254.93px] left-[400px] top-0 w-[352.014px]" data-name="Container">
      <Heading />
      <List 
        onScrollToHero={onScrollToHero}
        onScrollToFeatures={onScrollToFeatures}
        onScrollToFooter={onScrollToFooter}
        onOpenContact={onOpenContact}
      />
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute h-[26px] left-0 top-0 w-[352.014px]" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[25.2px] left-0 not-italic text-[16.8px] text-white top-0 tracking-[-0.42px] whitespace-nowrap">Contactez-nous</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[40px] left-0 top-[26px] w-[352.014px]" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[0px] text-white top-[20px] whitespace-nowrap">
        <span className="leading-[20px] text-[14px]">Email:</span>
        <span className="leading-[20px] text-[#d4d4d8] text-[14px]">{` `}</span>
        <span className="leading-[20px] text-[#d4d4d8] text-[14px]">orangedigitalcenter@orange.ma</span>
      </p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[20px] size-[15.994px] top-[12px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9939 15.9939">
        <g clipPath="url(#clip0_2_321)" id="Icon">
          <path d={svgPaths.p2c59da00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33282" />
          <path d={svgPaths.p20b6d8e8} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33282" />
        </g>
        <defs>
          <clipPath id="clip0_2_321">
            <rect fill="white" height="15.9939" width="15.9939" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

interface LinkProps {
  onOpenContact: () => void;
}

function Link({ onOpenContact }: LinkProps) {
  return (
    <div 
      onClick={onOpenContact}
      className="absolute bg-[#ff6900] h-[39.995px] left-0 rounded-[8px] top-[19.99px] w-[116.994px] cursor-pointer hover:bg-[#e05d00] transition-colors" 
      data-name="Link"
    >
      <Icon1 />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[43.99px] not-italic text-[14px] text-white top-[10px] whitespace-nowrap">Contact</p>
    </div>
  );
}

interface Container8Props {
  onOpenContact: () => void;
}

function Container8({ onOpenContact }: Container8Props) {
  return (
    <div className="absolute h-[189.751px] left-0 top-[66px] w-[352.014px]" data-name="Container">
      <Link onOpenContact={onOpenContact} />
    </div>
  );
}

interface Container7Props {
  onOpenContact: () => void;
}

function Container7({ onOpenContact }: Container7Props) {
  return (
    <div className="absolute h-[254.93px] left-[799.99px] top-0 w-[352.014px]" data-name="Container">
      <Heading1 />
      <Paragraph2 />
      <Container8 onOpenContact={onOpenContact} />
    </div>
  );
}

interface Container2Props {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

function Container2({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact }: Container2Props) {
  return (
    <div className="absolute h-[254.93px] left-[63.5px] top-[63.97px] w-[1152.004px]" data-name="Container">
      <Container3 />
      <Container6 
        onScrollToHero={onScrollToHero}
        onScrollToFeatures={onScrollToFeatures}
        onScrollToFooter={onScrollToFooter}
        onOpenContact={onOpenContact}
      />
      <Container7 onOpenContact={onOpenContact} />
    </div>
  );
}

function Text() {
  return <div className="-translate-x-1/2 absolute h-[16px] left-1/2 top-[28px] w-[334px]" data-name="Text" />;
}

function ContainerMargin() {
  return (
    <div className="absolute border border-[rgba(255,255,255,0.3)] border-solid h-px left-[64px] top-[336.07px] w-[1152px]" data-name="Container:margin">
      <Text />
    </div>
  );
}

interface Container1Props {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

function Container1({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact }: Container1Props) {
  return (
    <div className="absolute h-[423px] left-[76px] top-[-0.03px] w-[1280px]" data-name="Container">
      <Container2 
        onScrollToHero={onScrollToHero}
        onScrollToFeatures={onScrollToFeatures}
        onScrollToFooter={onScrollToFooter}
        onOpenContact={onOpenContact}
      />
      <ContainerMargin />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[473px] not-italic text-[#9f9fa9] text-[12px] top-[353.07px] whitespace-nowrap">© 2026 Orange Digital Center Maroc. Tous droits réservés.</p>
    </div>
  );
}

interface FooterProps {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onScrollToHero, onScrollToFeatures, onScrollToFooter, onOpenContact }: FooterProps) {
  return (
    <div className="bg-black relative size-full" data-name="Container">
      <Container1 
        onScrollToHero={onScrollToHero}
        onScrollToFeatures={onScrollToFeatures}
        onScrollToFooter={onScrollToFooter}
        onOpenContact={onOpenContact}
      />
    </div>
  );
}
