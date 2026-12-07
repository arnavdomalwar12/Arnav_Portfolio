"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top glowing cyber-cyan scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-cyan via-matrix-green to-cyber-cyan origin-left z-50 pointer-events-none shadow-[0_0_10px_#00ffcc]"
      />

      {/* Floating Scroll-to-Top HUD button (bottom-left so it never overlaps RobotAssistant) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-950/80 border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/15 hover:border-cyber-cyan backdrop-blur-md font-mono text-[10px] tracking-widest uppercase transition-colors pointer-events-auto shadow-[0_0_15px_rgba(0,255,204,0.15)]"
          >
            <ArrowUp size={13} />
            <span>TOP</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
