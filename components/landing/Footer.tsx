import { svgFooterPaths as svgPaths } from "./svg-footer";

interface FooterProps {
  onScrollToHero: () => void;
  onScrollToFeatures: () => void;
  onScrollToFooter: () => void;
  onOpenContact: () => void;
}

export default function Footer({
  onScrollToHero,
  onScrollToFeatures,
  onScrollToFooter,
  onOpenContact,
}: FooterProps) {
  return (
    <footer className="w-full bg-black border-t border-white/[0.08] py-10 md:py-14 px-6 md:px-10 font-sans text-white">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16">
        {/* Left Column: Logo, description text, social links */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="h-[3rem] w-[13.8rem] relative" data-name="Container">
            <img 
              alt="Orange Digital Center Logo" 
              className="h-full object-contain object-left pointer-events-none" 
              src="/landing/odc-logo.png" 
            />
          </div>
          <p className="text-[#9f9fa9] text-[0.875rem] leading-[1.6] max-w-sm">
            Un hub d'innovation dédié au développement des compétences sur les nouveaux métiers du numérique, à l'emploi et à l'entrepreneuriat, présent dans 17 pays d'Afrique et du Moyen Orient.
          </p>
          <div className="flex flex-col gap-2.5 mt-2">
            <span className="text-white/50 text-[0.875rem]">Suivez nos actualités sur les réseaux sociaux</span>
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/orangemaroc/?locale=ar_AR&utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877f2] rounded-full w-[2.25rem] h-[2.25rem] flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90"
                data-name="Link - Facebook"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <svg className="size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip_facebook)">
                      <path d={svgPaths.p2b40d080} fill="white" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                    </g>
                    <defs>
                      <clipPath id="clip_facebook">
                        <rect fill="white" height="16" width="16" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Center Column: Quick Links */}
        <div className="md:col-span-3 flex flex-col gap-4 md:pl-6 lg:pl-12">
          <h3 className="font-semibold text-[1.05rem] text-white tracking-wide">Liens rapides</h3>
          <ul className="flex flex-col gap-3 text-[0.875rem] text-[#d4d4d8]">
            <li>
              <button 
                onClick={onScrollToHero}
                className="hover:text-[#ff7900] transition-colors text-left cursor-pointer"
              >
                Services
              </button>
            </li>
            <li>
              <button 
                onClick={onScrollToFeatures}
                className="hover:text-[#ff7900] transition-colors text-left cursor-pointer"
              >
                Fonctionnalités
              </button>
            </li>
            <li>
              <button 
                onClick={onScrollToFooter}
                className="hover:text-[#ff7900] transition-colors text-left cursor-pointer"
              >
                À propos
              </button>
            </li>
            <li>
              <button 
                onClick={onOpenContact}
                className="hover:text-[#ff7900] transition-colors text-left cursor-pointer"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Right Column: Contact Details */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h3 className="font-semibold text-[1.05rem] text-white tracking-wide">Contactez-nous</h3>
          <p className="text-[0.875rem] text-[#d4d4d8] leading-[1.6]">
            <span className="text-white font-medium">Email: </span>
            <a 
              href="mailto:orangedigitalcenter@orange.ma" 
              className="hover:text-[#ff7900] transition-colors"
            >
              orangedigitalcenter@orange.ma
            </a>
          </p>
          <div 
            onClick={onOpenContact}
            className="bg-[#ff6900] hover:bg-[#e05d00] h-[2.5rem] w-[7.3rem] rounded-lg cursor-pointer flex items-center justify-center gap-2 transition-colors self-start" 
            data-name="Link"
          >
            <div className="w-4 h-4">
              <svg className="size-full" fill="none" viewBox="0 0 16 16">
                <g clipPath="url(#clip_mail)">
                  <path d={svgPaths.p2c59da00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  <path d={svgPaths.p20b6d8e8} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                </g>
                <defs>
                  <clipPath id="clip_mail">
                    <rect fill="white" height="16" width="16" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span className="text-[0.875rem] font-medium text-white">Contact</span>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto border-t border-white/[0.08] mt-10 pt-6 text-center text-xs text-[#9f9fa9]">
        © 2026 Orange Digital Center Maroc. Tous droits réservés.
      </div>
    </footer>
  );
}
