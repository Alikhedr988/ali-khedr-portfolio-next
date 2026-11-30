"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

/** Card frame shared by films and videos: 3-D tilt, cursor glow and top accent line. */
export function TiltCard({
  children,
  tilt = 13,
  className = "",
}: {
  children: React.ReactNode;
  /** Maximum rotation in degrees */
  tilt?: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3-D tilt
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotX = useSpring(rawRotX, { stiffness: 130, damping: 26 });
  const rotY = useSpring(rawRotY, { stiffness: 130, damping: 26 });

  // Cursor glow
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgb(201 149 69 / 0.12), transparent 65%)`;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const c = cardRef.current;
    if (!c) return;
    const r  = c.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top)  / r.height;
    rawRotX.set((0.5 - ny) * tilt);
    rawRotY.set((nx - 0.5) * tilt);
    glowX.set(nx * 100);
    glowY.set(ny * 100);
  };
  const onMouseLeave = () => {
    rawRotX.set(0); rawRotY.set(0);
    glowX.set(50);  glowY.set(50);
  };

  return (
    // Outer: 3-D tilt — NO overflow-hidden so the tilt shows properly
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1100 }}
      className={`group relative border border-cream/5 bg-ink-2 transition-colors duration-500 hover:border-ochre/25 ${className}`}
    >
      {/* Cursor-tracked glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glowBg }}
        aria-hidden
      />

      {/* Top edge accent line */}
      <div className="absolute inset-x-0 top-0 z-20 h-px w-0 bg-ochre transition-all duration-500 group-hover:w-full" />

      {children}
    </motion.div>
  );
}
