"use client";

import HeroOverlay from "@/components/hud/HeroOverlay";

export default function Home() {
  return (
    <div id="scroll-container" className="relative z-10 w-full min-h-screen">
      <HeroOverlay />
    </div>
  );
}
