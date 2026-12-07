"use client";

import AboutOverlay from "@/components/hud/AboutOverlay";
import Footer from "@/components/hud/Footer";

export default function AboutPage() {
  return (
    <div id="scroll-container" className="relative z-10 w-full min-h-screen">
      <AboutOverlay />
      <Footer />
    </div>
  );
}
