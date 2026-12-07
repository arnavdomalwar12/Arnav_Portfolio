"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const ROUTE_ORDER = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Work" },
  { path: "/experience", label: "Experience" },
  { path: "/about", label: "About" },
];

const OVERSCROLL_THRESHOLD = 160;
const BOUNDARY_HALT_MS = 650;
const NAV_COOLDOWN_MS = 1800;

export default function RouteScrollNavigator() {
  const pathname = usePathname();
  const router = useRouter();

  const currentIndex = ROUTE_ORDER.findIndex((r) => r.path === pathname);
  const prevRoute = currentIndex > 0 ? ROUTE_ORDER[currentIndex - 1] : null;
  const nextRoute =
    currentIndex >= 0 && currentIndex < ROUTE_ORDER.length - 1
      ? ROUTE_ORDER[currentIndex + 1]
      : null;

  const isNavigatingRef = useRef(false);
  const downDeltaRef = useRef(0);
  const upDeltaRef = useRef(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const atTopSinceRef = useRef<number | null>(null);
  const atBottomSinceRef = useRef<number | null>(null);

  const [atBottom, setAtBottom] = useState(false);

  // Reset cooldown & overscroll accumulators on route change
  useEffect(() => {
    downDeltaRef.current = 0;
    upDeltaRef.current = 0;
    const now = Date.now();
    atTopSinceRef.current = now;
    atBottomSinceRef.current = null;
    const t = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 800);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (currentIndex === -1) return;

    const checkScrollBounds = () => {
      const now = Date.now();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const isTop = window.scrollY <= 2;
      const isBottom = maxScroll <= 2 || window.scrollY >= maxScroll - 2;

      if (isTop) {
        if (atTopSinceRef.current === null) atTopSinceRef.current = now;
      } else {
        atTopSinceRef.current = null;
      }

      if (isBottom) {
        if (atBottomSinceRef.current === null) atBottomSinceRef.current = now;
      } else {
        atBottomSinceRef.current = null;
      }

      setAtBottom(maxScroll <= 4 || window.scrollY >= maxScroll - 24);
    };

    checkScrollBounds();
    window.addEventListener("scroll", checkScrollBounds, { passive: true });
    window.addEventListener("resize", checkScrollBounds, { passive: true });

    const triggerNavigation = (targetPath: string) => {
      if (isNavigatingRef.current) return;
      isNavigatingRef.current = true;
      downDeltaRef.current = 0;
      upDeltaRef.current = 0;
      router.push(targetPath);
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, NAV_COOLDOWN_MS);
    };

    const scheduleDeltaReset = () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        downDeltaRef.current = 0;
        upDeltaRef.current = 0;
      }, 600);
    };

    const handleWheel = (e: WheelEvent) => {
      if (isNavigatingRef.current) return;

      // Ignore wheel events inside inner scrollable containers (e.g., assistant chat)
      const target = e.target as HTMLElement | null;
      if (target?.closest(".overflow-y-auto")) return;

      const now = Date.now();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const isAtTop = window.scrollY <= 2;
      const isAtBottom = maxScroll <= 2 || window.scrollY >= maxScroll - 2;

      if (e.deltaY > 0 && isAtBottom && nextRoute) {
        upDeltaRef.current = 0;
        // Enforce a halt at the bottom before allowing page change
        if (atBottomSinceRef.current === null) {
          atBottomSinceRef.current = now;
          return;
        }
        if (now - atBottomSinceRef.current < BOUNDARY_HALT_MS) {
          downDeltaRef.current = 0;
          return;
        }
        downDeltaRef.current += e.deltaY;
        scheduleDeltaReset();
        if (downDeltaRef.current >= OVERSCROLL_THRESHOLD) {
          triggerNavigation(nextRoute.path);
        }
      } else if (e.deltaY < 0 && isAtTop && prevRoute) {
        downDeltaRef.current = 0;
        // Enforce a halt at the top before allowing page change
        if (atTopSinceRef.current === null) {
          atTopSinceRef.current = now;
          return;
        }
        if (now - atTopSinceRef.current < BOUNDARY_HALT_MS) {
          upDeltaRef.current = 0;
          return;
        }
        upDeltaRef.current += Math.abs(e.deltaY);
        scheduleDeltaReset();
        if (upDeltaRef.current >= OVERSCROLL_THRESHOLD) {
          triggerNavigation(prevRoute.path);
        }
      } else {
        downDeltaRef.current = 0;
        upDeltaRef.current = 0;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isNavigatingRef.current || touchStartYRef.current === null) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest(".overflow-y-auto")) return;

      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const swipeDelta = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      const now = Date.now();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const isAtTop = window.scrollY <= 2;
      const isAtBottom = maxScroll <= 2 || window.scrollY >= maxScroll - 2;

      if (
        swipeDelta > 85 &&
        isAtBottom &&
        nextRoute &&
        atBottomSinceRef.current !== null &&
        now - atBottomSinceRef.current >= BOUNDARY_HALT_MS
      ) {
        triggerNavigation(nextRoute.path);
      } else if (
        swipeDelta < -85 &&
        isAtTop &&
        prevRoute &&
        atTopSinceRef.current !== null &&
        now - atTopSinceRef.current >= BOUNDARY_HALT_MS
      ) {
        triggerNavigation(prevRoute.path);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkScrollBounds);
      window.removeEventListener("resize", checkScrollBounds);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [currentIndex, nextRoute, prevRoute, router]);

  if (currentIndex === -1) return null;

  return (
    <AnimatePresence>
      {(atBottom && nextRoute) || prevRoute ? (
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden sm:flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-950/75 border border-gray-800/80 backdrop-blur-md pointer-events-auto"
        >
          {prevRoute && (
            <button
              onClick={() => router.push(prevRoute.path)}
              className="flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase text-gray-400 hover:text-cyber-cyan transition-colors cursor-pointer"
            >
              <ChevronUp size={12} />
              <span>{prevRoute.label}</span>
            </button>
          )}
          {prevRoute && nextRoute && atBottom && (
            <span className="text-gray-700 font-mono text-[10px]">|</span>
          )}
          {atBottom && nextRoute && (
            <button
              onClick={() => router.push(nextRoute.path)}
              className="flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase text-cyber-cyan hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll: {nextRoute.label}</span>
              <ChevronDown size={12} className="animate-bounce" />
            </button>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
