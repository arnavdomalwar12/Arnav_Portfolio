"use client";

import ProjectsOverlay from "@/components/hud/ProjectsOverlay";
import Footer from "@/components/hud/Footer";

export default function WorkPage() {
  return (
    <div id="scroll-container" className="relative z-10 w-full min-h-screen">
      <ProjectsOverlay />
      <Footer />
    </div>
  );
}
