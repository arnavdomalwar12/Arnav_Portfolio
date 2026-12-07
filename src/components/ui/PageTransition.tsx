"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useMemo, useRef, useState } from "react";

/* ═══════════════════════════════════════════
   ACCENT & LABEL PER ROUTE
   ═══════════════════════════════════════════ */
function getRouteMeta(pathname: string): { color: string; glow: string; label: string } {
  if (pathname.startsWith("/about"))
    return { color: "#ffaa00", glow: "rgba(255, 170, 0, 0.5)", label: "ABOUT" };
  if (pathname.startsWith("/work"))
    return { color: "#00ff66", glow: "rgba(0, 255, 102, 0.5)", label: "WORK" };
  if (pathname.startsWith("/experience"))
    return { color: "#00bbff", glow: "rgba(0, 187, 255, 0.5)", label: "EXPERIENCE" };
  if (pathname.startsWith("/resume"))
    return { color: "#00ffcc", glow: "rgba(0, 255, 204, 0.5)", label: "RESUME" };
  return { color: "#00ffcc", glow: "rgba(0, 255, 204, 0.5)", label: "HOME" };
}

/* ═══════════════════════════════════════════
   RC PLANE SVG (Top-down sleek aerospace profile)
   ═══════════════════════════════════════════ */
function RcPlaneSvg({ accentColor }: { accentColor: string }) {
  return (
    <svg
      width="220"
      height="160"
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_0_24px_rgba(0,255,204,0.65)]"
    >
      {/* Wingtip contrails */}
      <line x1="0" y1="16" x2="62" y2="16" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1="0" y1="104" x2="62" y2="104" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Horizontal Tail Stabilizer */}
      <path
        d="M28 60 L14 38 L24 38 L44 56 L44 64 L24 82 L14 82 Z"
        fill="#1e293b"
        stroke={accentColor}
        strokeWidth="1.4"
      />

      {/* Main Swept Wings */}
      <path
        d="M94 55 L58 14 L72 14 L112 53 L112 67 L72 106 L58 106 L94 65 Z"
        fill="#f1f5f9"
        stroke={accentColor}
        strokeWidth="1.6"
      />

      {/* Wing Aileron / Trim Accents */}
      <path d="M62 18 L70 18 L86 38 L78 38 Z" fill={accentColor} fillOpacity="0.9" />
      <path d="M62 102 L70 102 L86 82 L78 82 Z" fill={accentColor} fillOpacity="0.9" />

      {/* Fuselage */}
      <path
        d="M18 57 C42 53, 98 52, 138 57.5 C144 58.5, 144 61.5, 138 62.5 C98 68, 42 67, 18 63 Z"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="1.2"
      />

      {/* Cockpit Canopy */}
      <ellipse cx="105" cy="60" rx="14" ry="4.2" fill="#0f172a" stroke={accentColor} strokeWidth="1.2" />

      {/* Vertical Tail Fin Stripe */}
      <rect x="20" y="58.5" width="18" height="3" rx="1.5" fill={accentColor} />

      {/* Spinning Propeller Blur Disc */}
      <ellipse cx="145" cy="60" rx="2.8" ry="20" fill={accentColor} fillOpacity="0.55" />
      <circle cx="143" cy="60" r="2.8" fill={accentColor} />

      {/* Wingtip Navigation Strobes */}
      <circle cx="64" cy="16" r="2.8" fill="#00ff66" />
      <circle cx="64" cy="104" r="2.8" fill="#ff3366" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   RC PLANE FLYBY OVERLAY
   ═══════════════════════════════════════════ */
function RcPlaneOverlay({
  flybyId,
  meta,
}: {
  flybyId: number;
  meta: { color: string; glow: string; label: string };
}) {
  return (
    <motion.div
      key={`flyby-${flybyId}`}
      className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Sweeping dark veil that wipes across left -> right, then exits right */}
      <motion.div
        className="absolute inset-0 bg-[#07080d] border-r-2"
        style={{
          borderColor: meta.color,
          boxShadow: `0 0 40px ${meta.glow}`,
        }}
        initial={{ x: "-105%" }}
        animate={{ x: ["-105%", "0%", "0%", "105%"] }}
        transition={{
          duration: 1.45,
          times: [0, 0.35, 0.62, 1],
          ease: [0.65, 0, 0.35, 1],
        }}
      >
        {/* Subtle horizontal flight-path line */}
        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px opacity-40"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${meta.color} 50%, transparent 100%)`,
          }}
        />

        {/* Centered route badge during mid-sweep */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.35em" }}
            animate={{ opacity: [0, 1, 1, 0], letterSpacing: "0.25em" }}
            transition={{ duration: 1.45, times: [0, 0.25, 0.7, 1] }}
            className="font-mono text-sm md:text-base font-bold uppercase px-5 py-2 rounded-full border bg-black/60 backdrop-blur-sm"
            style={{
              color: meta.color,
              borderColor: `${meta.color}66`,
            }}
          >
            {meta.label}
          </motion.span>
        </div>
      </motion.div>

      {/* Glowing slipstream trail behind the RC plane */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 h-[3px] w-[50vw]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${meta.color} 100%)`,
          boxShadow: `0 0 18px ${meta.glow}`,
        }}
        initial={{ x: "-65vw", opacity: 0 }}
        animate={{ x: ["-65vw", "95vw"], opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 1.45,
          ease: [0.4, 0, 0.2, 1],
        }}
      />

      {/* RC Plane flying left -> right */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2"
        initial={{ x: "-22vw", y: 12, rotate: -4 }}
        animate={{
          x: "118vw",
          y: [12, -12, 4, -4],
          rotate: [-4, 2, -2, 0],
        }}
        transition={{
          duration: 1.45,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        <RcPlaneSvg accentColor={meta.color} />
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE TRANSITION
   ═══════════════════════════════════════════ */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef<string>(pathname);
  const [flybyId, setFlybyId] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const meta = useMemo(() => getRouteMeta(pathname), [pathname]);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const startTimer = setTimeout(() => {
      setFlybyId((id) => id + 1);
      setIsTransitioning(true);
    }, 0);
    const endTimer = setTimeout(() => {
      setIsTransitioning(false);
    }, 1500);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, delay: 0.45, ease: "easeInOut" }}
          className="w-full min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {isTransitioning && <RcPlaneOverlay flybyId={flybyId} meta={meta} />}
      </AnimatePresence>
    </>
  );
}
