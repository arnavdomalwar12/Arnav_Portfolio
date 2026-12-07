"use client";

import dynamic from "next/dynamic";
import { usePortfolioStore } from "@/store/usePortfolioStore";

const SceneManager = dynamic(
  () => import("@/components/three/SceneManager"),
  { ssr: false }
);

export default function SceneWrapper() {
  const introComplete = usePortfolioStore((s) => s.introComplete);

  // Don't mount the heavy Three.js canvas until the intro animation finishes
  if (!introComplete) return null;

  return <SceneManager />;
}
