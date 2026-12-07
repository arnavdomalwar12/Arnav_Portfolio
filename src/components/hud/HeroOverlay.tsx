"use client";

import { motion } from "framer-motion";

export default function HeroOverlay() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section id="hero" className="section-panel hud-overlay flex-col justify-end items-center pb-16">
      <motion.div
        className="max-w-3xl pointer-events-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-4 leading-tight"
          style={{
            textShadow:
              "0 2px 8px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7), 0 0 60px rgba(0,0,0,0.4)",
          }}
        >
          Welcome to <br />
          <span className="text-cyber-cyan glow-cyan">
            Arnav&apos;s Portfolio
          </span>
        </motion.h1>


        {/* Tags */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-gradient-to-r from-cyber-cyan/50 to-transparent" />
          <span
            className="font-mono text-[9px] text-gray-400 tracking-widest uppercase"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.95)" }}
          >
            WEB DEV · IOT · AI/ML · ROBOTICS · C++/JAVA
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-cyber-cyan/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
