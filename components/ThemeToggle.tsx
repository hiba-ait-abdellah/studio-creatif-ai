"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid hydration mismatch — render a placeholder until mounted
  if (!mounted) {
    return (
      <div className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full flex items-center justify-center
                 bg-[var(--bg-surface)] border border-[var(--border-subtle)]
                 hover:border-[var(--brand)] hover:shadow-glow
                 transition-all duration-200 ease-[var(--ease-spring)]
                 cursor-pointer"
      aria-label="Changer le thème"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ rotate: -180, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 180, opacity: 0, scale: 0.6 }}
          transition={{
            duration: 0.35,
            ease: [0.34, 1.56, 0.64, 1], // spring bounce from Design System
          }}
          className="flex items-center justify-center text-[var(--text-secondary)]"
        >
          {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
