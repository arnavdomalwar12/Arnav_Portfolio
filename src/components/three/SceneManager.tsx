"use client";

import { Canvas } from "@react-three/fiber";
import { CameraRig } from "@/hooks/useScrollTimeline";
import HeroScene from "./HeroScene";
import AboutScene from "./AboutScene";
import ProjectsScene from "./ProjectsScene";
import GlobalDrone from "./GlobalDrone";

export default function SceneManager() {
  return (
    <div className="fixed inset-0 z-0 bg-[#0a0a0f] pointer-events-none">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#0a0a0f"]} />
        <fog attach="fog" args={["#0a0a0f", 8, 20]} />

        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        
        <CameraRig />

        <HeroScene />
        <AboutScene />
        <ProjectsScene />
        
        {/* Drone that constantly orbits the camera everywhere */}
        <GlobalDrone />
      </Canvas>
    </div>
  );
}