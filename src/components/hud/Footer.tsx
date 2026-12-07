"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, Check } from "lucide-react";
import { motion, useSpring } from "framer-motion";

function MagneticButton({ children, className, onClick, href }: { children: React.ReactNode, className?: string, onClick?: (e: React.MouseEvent) => void, href?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Element = href ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x, y }}
      className={`relative inline-block ${className}`}
      onClick={onClick}
    >
      <Element href={href} target={href ? "_blank" : undefined} rel={href ? "noopener noreferrer" : undefined} className="block cursor-pointer">
        {children}
      </Element>
    </motion.div>
  );
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to HH:MM:SS IST
      const timeString = now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'Asia/Kolkata' });
      setTime(`LOCAL TIME: ${timeString} IST`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('arnavdomalwar971@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full relative z-10 pointer-events-auto mt-24 mb-24 px-6">
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center justify-center border-t border-gray-800">
        
        <div className="flex items-center gap-2 mb-8">
          <span className="w-1.5 h-1.5 bg-cyber-cyan animate-pulse rounded-full" />
          <span className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">Transmission End</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-12 text-center">
          Ready to initiate <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-blue-500">contact?</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <MagneticButton onClick={handleCopyEmail}>
            <div className="flex items-center gap-2 px-6 py-3 bg-gray-900 border border-gray-700 hover:border-cyber-cyan transition-colors rounded-full text-white font-mono text-xs tracking-widest shadow-lg shadow-black/50">
              {copied ? <Check size={14} className="text-cyber-cyan" /> : <Mail size={14} className="text-gray-400" />}
              {copied ? "COPIED TO CLIPBOARD" : "ARNAVDOMALWAR971@GMAIL.COM"}
            </div>
          </MagneticButton>

          <MagneticButton href="https://github.com/arnavdomalwar12">
            <div className="px-6 py-3 bg-gray-900 border border-gray-700 hover:border-cyber-cyan transition-colors rounded-full text-white font-mono text-xs tracking-widest">
              GITHUB
            </div>
          </MagneticButton>

          <MagneticButton href="https://www.linkedin.com/in/arnav-domalwar-12-/">
            <div className="px-6 py-3 bg-gray-900 border border-gray-700 hover:border-cyber-cyan transition-colors rounded-full text-white font-mono text-xs tracking-widest">
              LINKEDIN
            </div>
          </MagneticButton>
        </div>
          
        <div className="flex flex-col md:flex-row items-center justify-between w-full border-t border-gray-800 pt-8 mt-4 gap-4">
          <div className="font-mono text-[10px] text-gray-600 tracking-widest flex flex-col items-center gap-2">
            <span>&copy; {new Date().getFullYear()} ARNAV VIJAY DOMALWAR // ALL SYSTEMS NOMINAL</span>
          </div>
          <span className="font-mono text-[10px] text-cyber-cyan tracking-widest font-bold">
            {time}
          </span>
        </div>
      </div>
    </footer>
  );
}
