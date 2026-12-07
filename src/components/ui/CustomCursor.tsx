"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const isHoveringRef = useRef(false);
  const currentScale = useRef(1);
  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);

  const animate = useCallback(function loop() {
    // Smooth interpolation for buttery cursor movement & hover scale
    const ease = 0.18;
    currentPos.current.x += (mousePos.current.x - currentPos.current.x) * ease;
    currentPos.current.y += (mousePos.current.y - currentPos.current.y) * ease;
    const targetScale = isHoveringRef.current ? 4 : 1;
    currentScale.current += (targetScale - currentScale.current) * 0.2;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%) scale(${currentScale.current})`;
    }

    rafId.current = requestAnimationFrame(loop);
  }, []);

  useEffect(() => {
    // Hide cursor on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const t = setTimeout(() => setIsVisible(true), 0);

    const updateCursor = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hoverable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button");
      const next = !!hoverable;
      if (isHoveringRef.current !== next) {
        isHoveringRef.current = next;
        setIsHovering(next);
      }
    };

    window.addEventListener("mousemove", updateCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", updateCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(rafId.current);
      clearTimeout(t);
    };
  }, [animate]);

  if (!isVisible) return null;

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 pointer-events-none z-[100] rounded-full mix-blend-difference"
      style={{
        width: 8,
        height: 8,
        backgroundColor: "var(--cyber-cyan, #00ffcc)",
        willChange: "transform",
        transition: "width 0.25s, height 0.25s, opacity 0.25s",
        opacity: isHovering ? 0.6 : 1,
      }}
    />
  );
}
