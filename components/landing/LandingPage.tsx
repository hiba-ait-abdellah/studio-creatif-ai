import React, { useState, useRef, useEffect } from "react";
import { Sparkles, ArrowRight, Play, Hexagon, Package, ArrowUpRight, X, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LandingPageProps {
  onStart: () => void;
}

/**
 * Full-bleed cinematic background using the supplied robot workstation artwork.
 * The artwork already carries the orange halo, particles, floating cubes, etc.
 */
function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050505]">
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: "url('/landing/image-4.png')",
          backgroundPosition: "68% 38%",
        }}
      />

      {/* Left darkening for copy legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.92) 22%, rgba(5,5,5,0.55) 42%, rgba(5,5,5,0.15) 60%, rgba(5,5,5,0.05) 100%)",
        }}
      />

      {/* Top + bottom vignette to anchor navbar / cards / footer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.85) 0%, transparent 16%, transparent 52%, rgba(5,5,5,0.85) 82%, #050505 100%)",
        }}
      />
    </div>
  );
}

interface HeroContentProps {
  onStart: () => void;
  onPlayVideo: () => void;
}

function HeroContent({ onStart, onPlayVideo }: HeroContentProps) {
  return (
    <div className="max-w-xl">
      {/* Badge */}
      <div
        className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-1.5"
        style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
      >
        <Sparkles className="h-3 w-3 text-[#FF7900]" strokeWidth={2.4} />
        <span
          className="text-white/70"
          style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.2em" }}
        >
          CRAFTING UNIQUE BRAND IDENTITIES
        </span>
      </div>

      {/* Heading */}
      <h1
        className="text-white font-sans"
        style={{
          fontSize: "clamp(2.5rem, 4.6vw, 4rem)",
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
        }}
      >
        Branding that you<br />need <span style={{ color: "#FF7900" }}>Indeed</span>
      </h1>

      {/* Paragraph */}
      <p
        className="mt-6 max-w-md text-white/55 font-sans"
        style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.6 }}
      >
        Elevate your brand with custom identity and package design. Showcase
        your story through bold visuals and strategic design solutions.
      </p>

      {/* CTAs */}
      <div className="mt-8 flex items-center gap-5">
        <button
          onClick={onStart}
          className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-white transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
          style={{
            fontSize: 14,
            fontWeight: 600,
            background: "#FF7900",
            boxShadow: "0 10px 30px rgba(255,121,0,0.4)",
          }}
        >
          Commencer maintenant
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.4}
          />
        </button>

        <button 
          onClick={onPlayVideo}
          className="group flex items-center gap-3 text-left cursor-pointer outline-none rounded-lg transition-all"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors group-hover:bg-white/5 group-hover:border-white/30 group-hover:scale-105 duration-200">
            <Play className="h-4 w-4 fill-white" strokeWidth={0} />
          </span>
          <span className="leading-tight font-sans">
            <span
              className="block text-white group-hover:text-[#FF7900] transition-colors duration-200"
              style={{ fontSize: 13, fontWeight: 600 }}
            >
              Découvrez le fonctionnement
            </span>
            <span
              className="block text-white/45"
              style={{ fontSize: 11, fontWeight: 400 }}
            >
              Présentation vidéo
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Hexagon,
    title: "Custom Identity",
    description: "Unique visual identities that reflect your brand's values and vision.",
  },
  {
    icon: Sparkles,
    title: "Strategic Design",
    description: "Design solutions built on strategy to create meaningful impact.",
  },
  {
    icon: Package,
    title: "Brand Packaging",
    description: "Packaging that elevates your product and strengthens recognition.",
  },
];

function FeatureCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, description }) => (
        <div
          key={title}
          className="group relative rounded-2xl border border-white/[0.08] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7900]/30"
          style={{
            background: "#111111",
            boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          }}
        >
          {/* subtle orange glow on hover */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(120% 80% at 0% 0%, rgba(255,121,0,0.10), transparent 60%)",
            }}
          />

          <div className="relative flex items-start justify-between">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08]"
              style={{ background: "rgba(255,121,0,0.08)" }}
            >
              <Icon className="h-5 w-5 text-[#FF7900]" strokeWidth={2} />
            </span>
            <ArrowUpRight
              className="h-5 w-5 text-white/30 transition-colors group-hover:text-[#FF7900]"
              strokeWidth={2}
            />
          </div>

          <h3
            className="relative mt-5 text-white font-sans"
            style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}
          >
            {title}
          </h3>
          <p
            className="relative mt-2 text-white/45 font-sans"
            style={{ fontSize: 13, fontWeight: 400, lineHeight: 1.55 }}
          >
            {description}
          </p>
        </div>
      ))}
    </div>
  );
}

interface ContactModalProps {
  onClose: () => void;
}

function ContactModal({ onClose }: ContactModalProps) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.message) {
      return;
    }
    setStatus("sending");
    
    // Simulate API call for mail sending
    setTimeout(() => {
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", message: "" });
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#111111] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[#FF7900]/20 z-10">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {status === "success" ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
              <Check className="text-green-500 w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Message envoyé !</h3>
            <p className="text-white/50 text-sm mb-6 max-w-xs mx-auto">
              Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
            </p>
            <button 
              onClick={onClose}
              className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white transition-all cursor-pointer"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight font-display">Contactez-nous</h2>
              <p className="text-white/40 text-xs mt-1">Envoyez-nous un message et nous vous répondrons au plus vite.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5 font-sans">Prénom</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Hiba"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-[#FF7900] focus:ring-1 focus:ring-[#FF7900] outline-none rounded-lg px-3 py-2.5 text-white placeholder-white/10 transition-all font-sans text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5 font-sans">Nom</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Ait Abdellah"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-[#FF7900] focus:ring-1 focus:ring-[#FF7900] outline-none rounded-lg px-3 py-2.5 text-white placeholder-white/10 transition-all font-sans text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5 font-sans">Email</label>
              <input 
                type="email" 
                required
                placeholder="nom@exemple.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-[#FF7900] focus:ring-1 focus:ring-[#FF7900] outline-none rounded-lg px-3 py-2.5 text-white placeholder-white/10 transition-all font-sans text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1.5 font-sans">Message</label>
              <textarea 
                required
                rows={4}
                placeholder="Votre message ici..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-[#FF7900] focus:ring-1 focus:ring-[#FF7900] outline-none rounded-lg px-3 py-2.5 text-white placeholder-white/10 transition-all font-sans text-sm h-32 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3 rounded-full text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              style={{
                background: "#FF7900",
                boxShadow: "0 4px 20px rgba(255,121,0,0.35)",
              }}
            >
              {status === "sending" ? "Envoi en cours..." : "Envoyer le message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface VideoModalProps {
  onClose: () => void;
}

function VideoModal({ onClose }: VideoModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-8"
    >
      {/* Click outside to close */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0c0c0c] z-10"
        style={{
          boxShadow: "0 25px 60px -15px rgba(255, 121, 0, 0.25), 0 0 40px rgba(0,0,0,0.9)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-all bg-white/10 hover:bg-white/20 p-2 rounded-full cursor-pointer z-20 hover:scale-110 active:scale-95"
          aria-label="Fermer la vidéo"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-video w-full h-full bg-black relative flex items-center justify-center">
          <video
            autoPlay
            controls
            playsInline
            className="w-full h-full object-contain"
            src="/videos/how-it-works.mp4"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("services");
  
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToHero = () => {
    heroRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;

      const featuresOffset = featuresRef.current?.offsetTop || 0;
      const footerOffset = footerRef.current?.offsetTop || 0;

      // Adjust with screen height threshold for visual transition timing
      const thresholdFeatures = featuresOffset - window.innerHeight / 2;
      const thresholdFooter = footerOffset - window.innerHeight / 2;

      if (scrollPos >= thresholdFooter) {
        setActiveSection("a_propos");
      } else if (scrollPos >= thresholdFeatures) {
        setActiveSection("fonctionnalites");
      } else {
        setActiveSection("services");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative w-full bg-[#050505] text-white">
      {/* Hero viewport — fills the first screen, can grow if needed */}
      <section ref={heroRef} className="relative w-full overflow-hidden">
        <HeroBackground />

        <div className="relative z-10 flex flex-col">
          {/* Full-width navbar */}
          <Navbar 
            onStart={onStart} 
            onScrollToHero={scrollToHero}
            onScrollToFeatures={scrollToFeatures}
            onScrollToFooter={scrollToFooter}
            onOpenContact={() => setIsContactOpen(true)}
            activeSection={activeSection}
          />

          {/* Hero copy */}
          <div className="mx-auto flex w-full max-w-7xl items-center px-6 py-16 sm:px-10">
            <HeroContent onStart={onStart} onPlayVideo={() => setIsVideoOpen(true)} />
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section ref={featuresRef} className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 sm:px-10">
        <FeatureCards />
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="relative w-full">
        <div className="h-[423px] w-full">
          <Footer 
            onScrollToHero={scrollToHero}
            onScrollToFeatures={scrollToFeatures}
            onScrollToFooter={scrollToFooter}
            onOpenContact={() => setIsContactOpen(true)}
          />
        </div>
      </footer>

      {isContactOpen && (
        <ContactModal onClose={() => setIsContactOpen(false)} />
      )}

      <AnimatePresence>
        {isVideoOpen && (
          <VideoModal onClose={() => setIsVideoOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
