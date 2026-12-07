"use client";

import { useState, useEffect } from "react";
import { Sacramento } from "next/font/google";
import { usePortfolioStore } from "@/store/usePortfolioStore";

const neonFont = Sacramento({
  weight: "400",
  subsets: ["latin"],
  display: "block",
});

export default function NeonIntro() {
  const [phase, setPhase] = useState<"write" | "glow" | "out" | "done">(
    "write"
  );
  const setIntroComplete = usePortfolioStore((s) => s.setIntroComplete);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("glow"), 2600);
    const t2 = setTimeout(() => setPhase("out"), 3400);
    const t3 = setTimeout(() => {
      setPhase("done");
      setIntroComplete();
    }, 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [setIntroComplete]);

  useEffect(() => {
    if (phase !== "done") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <>
      <div
        className={phase === "out" ? "ni-root ni-root-exit" : "ni-root"}
        aria-hidden="true"
      >
        {/* Soft ambient — no blur filter, just a pre-softened gradient */}
        <div className="ni-amb" />

        <div className="ni-wrap">
          <span
            className={`ni-txt ${neonFont.className}${
              phase === "glow" || phase === "out" ? " ni-done" : ""
            }`}
          >
            hello
          </span>
        </div>

        <p className={phase === "glow" ? "ni-sub ni-sub-on" : "ni-sub"}>
          initializing...
        </p>
      </div>

      <style jsx global>{`
        .ni-root {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          background: #060609;
          transform: translateZ(0);
        }
        .ni-root-exit {
          animation: ni-out 0.6s ease forwards;
        }
        @keyframes ni-out {
          to { opacity: 0; }
        }

        .ni-amb {
          position: absolute;
          width: 500px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(0,255,102,0.08) 0%, transparent 70%);
          pointer-events: none;
          opacity: 0;
          animation: ni-amb-in 0.6s ease 1.4s forwards;
        }
        @keyframes ni-amb-in { to { opacity: 1; } }

        .ni-txt {
          font-size: clamp(80px, 15vw, 170px);
          color: #00ff66;
          line-height: 1.2;
          letter-spacing: 3px;
          user-select: none;
          white-space: nowrap;
          transform: translateZ(0);
          text-shadow:
            0 0 8px rgba(0,255,102,0.7),
            0 0 30px rgba(0,255,102,0.3);
          clip-path: inset(0 100% 0 0);
          animation: ni-write 2.2s cubic-bezier(0.22, 0.61, 0.36, 1) 0.3s forwards;
        }
        .ni-done {
          clip-path: inset(0 0% 0 0) !important;
          animation: ni-flick 4s ease-in-out infinite !important;
        }
        @keyframes ni-write {
          to { clip-path: inset(0 0% 0 0); }
        }
        @keyframes ni-flick {
          0%, 100% { opacity: 1; }
          4% { opacity: 0.85; }
          6% { opacity: 1; }
          50% { opacity: 0.92; }
          52% { opacity: 1; }
        }

        .ni-sub {
          position: absolute;
          bottom: 14%;
          font-family: var(--font-geist-mono), monospace;
          font-size: 10px;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #00ff66;
          opacity: 0;
          pointer-events: none;
        }
        .ni-sub-on {
          animation: ni-sub-in 0.4s ease forwards;
        }
        @keyframes ni-sub-in { to { opacity: 0.3; } }
      `}</style>
    </>
  );
}
