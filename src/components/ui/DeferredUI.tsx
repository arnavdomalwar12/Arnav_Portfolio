"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import CustomCursor from "@/components/ui/CustomCursor";
import RobotAssistant from "@/components/ui/RobotAssistant";
import Navbar from "@/components/hud/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import RouteScrollNavigator from "@/components/ui/RouteScrollNavigator";

/**
 * Wraps heavy UI components that should only mount after the intro animation
 * completes, so they don't compete for GPU/CPU resources during the intro.
 */
export default function DeferredUI() {
  const introComplete = usePortfolioStore((s) => s.introComplete);

  if (!introComplete) return null;

  return (
    <>
      <ScrollProgress />
      <RouteScrollNavigator />
      <CustomCursor />
      <RobotAssistant />
      <Navbar />
    </>
  );
}
