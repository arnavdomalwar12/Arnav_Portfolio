"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";

const OVERLAY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 pointer-events-auto">
        <div className="border-glow-cyan backdrop-blur-md bg-slate-950/70 border-b border-cyber-cyan/20">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo / System ID */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse-glow" />
              <span className="font-mono text-sm text-cyber-cyan tracking-widest uppercase">
                PORTFOLIO
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {OVERLAY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-bold tracking-widest uppercase transition-colors ${
                    pathname === item.href ? "text-cyber-cyan glow-cyan" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Menu Toggle & Resume */}
            <div className="flex items-center gap-6">
              <Link 
                href="/resume" 
                className="hidden md:block px-4 py-1.5 border border-cyber-cyan/50 text-cyber-cyan font-mono text-xs tracking-widest hover:bg-cyber-cyan/10 transition-colors rounded-sm animate-shadow-pulse"
              >
                RESUME
              </Link>
              <button 
                onClick={() => setMenuOpen(true)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center pointer-events-auto"
          >
            <button 
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors p-2"
            >
              <X size={36} />
            </button>

            <div className="flex flex-col items-center gap-8 mb-20">
              {OVERLAY_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx, duration: 0.5, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`text-5xl md:text-7xl font-bold tracking-tight transition-colors ${
                      pathname === item.href ? "text-cyber-cyan" : "text-gray-400 hover:text-white"
                    }`}
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * OVERLAY_LINKS.length, duration: 0.5, ease: "easeOut" }}
                >
                  <Link
                    href="/about" // Contact is handled in footer of about currently
                    onClick={() => setMenuOpen(false)}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-gray-400 hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    Contact
                  </Link>
                </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-10 flex items-center gap-4 text-xs font-mono text-gray-500 tracking-widest uppercase"
            >
              <a href="https://github.com/arnavdomalwar12" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">GitHub</a>
              <span>•</span>
              <a href="https://www.linkedin.com/in/arnav-domalwar-12-/" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">LinkedIn</a>
              <span>•</span>
              <a href="https://www.instagram.com/arnav_domalwar_12_?avpt=bnd2MWU2NDl6ZXBj" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">Instagram</a>
              <span>•</span>
              <a href="https://x.com/Arnav_Domalwar_" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">X</a>
              <span>•</span>
              <a href="mailto:arnavdomalwar971@gmail.com" className="hover:text-cyber-cyan transition-colors">Email</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
