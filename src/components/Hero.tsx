"use client";

import { motion } from "framer-motion";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { useState } from "react";
import LoopVideo, { PlayToggle } from "@/components/ui/LoopVideo";
import ShowreelButton from "@/components/ShowreelButton";
import { withBasePath } from "@/lib/basePath";

export default function Hero() {
  const [paused, setPaused] = useState(false);
  // The mouse parallax and tilt are driven by src/lib/pointer.ts through the data-depth / data-hero-tilt attributes
  return (
    <section data-hero className="relative min-h-screen overflow-hidden">
      {/* ── Showreel loop as the background (8 s, silent, 0.45 MB; poster only on data saver) ── */}
      <div className="absolute inset-0 -z-10 bg-black" aria-hidden>
        <LoopVideo src={withBasePath("/videos/showreel-loop.mp4")} poster={withBasePath("/videos/showreel-poster.webp")} start="idle" paused={paused} />
      </div>
      {/* ── Warm grainy glow, screened over the film ── */}
      <GradientBackground className="mix-blend-screen" />
      {/* ── Dark overlay so Ali's name stays readable ── */}
      <div className="absolute inset-0 -z-10 bg-black/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* ── Layer 0: atmospheric blobs (deepest / slowest) ── */}
      <div
        data-depth="28"
        data-ease="0.12"
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="absolute right-[-8%] top-[-20%] h-[720px] w-[720px] rounded-full bg-ochre opacity-[0.045] blur-[140px]" />
        <div className="absolute bottom-[0%] left-[-18%] h-[560px] w-[640px] rounded-full bg-teal opacity-[0.05] blur-[110px]" />
      </div>

      {/* ── Layer 1: geometric accents (mid depth) ── */}
      <div
        data-depth="52"
        data-ease="0.15"
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        {/* Vertical rules */}
        <div className="absolute right-[13%] top-[16%] h-56 w-px bg-gradient-to-b from-transparent via-ochre/30 to-transparent" />
        <div className="absolute right-[16%] top-[24%] h-28 w-px bg-gradient-to-b from-transparent via-ochre/15 to-transparent" />
        {/* Horizontal rules */}
        <div className="absolute bottom-[26%] left-[5%] h-px w-44 bg-gradient-to-r from-transparent via-teal/25 to-transparent" />
        <div className="absolute top-[42%] left-[2%]  h-px w-20 bg-gradient-to-r from-transparent via-cream/10 to-transparent" />
        {/* Small square frame */}
        <div className="absolute right-[10%] bottom-[20%] h-14 w-14 border border-ochre/12" />
      </div>

      {/* ── Main content — 3-D tilted text block ── */}
      <div className="relative flex min-h-screen items-center px-6 pt-20 md:px-12">
        <div data-hero-tilt className="mx-auto w-full max-w-7xl">
          <div className="max-w-5xl">
            <p
              className="hero-in hero-d1 mb-10 font-mono text-[11px] tracking-[0.28em] text-muted"
            >
              JOURNALIST · PHOTOGRAPHER · FILMMAKER · MUSICIAN
            </p>

            <div className="overflow-hidden">
              <h1
                className="hero-in hero-d2 font-display font-light italic leading-[0.88] tracking-tight text-cream"
                style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}
              >
                Ali
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1
                className="hero-in hero-d3 font-display font-semibold leading-[0.88] tracking-tight text-ochre"
                style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}
              >
                AlSheikh
              </h1>
            </div>

            <div
              className="hero-in hero-d4 mt-10 flex items-center gap-8 md:mt-12"
            >
              <motion.a
                href="#work"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="group flex items-center gap-3 border border-cream/20 px-6 py-3 font-mono text-xs tracking-widest text-cream transition-colors duration-300 hover:border-ochre hover:text-ochre"
              >
                SEE THE WORK
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  ↗
                </span>
              </motion.a>
              <a
                href="#contact"
                className="font-mono text-xs tracking-widest text-muted transition-colors duration-200 hover:text-cream"
              >
                GET IN TOUCH
              </a>
            </div>
            <div className="hero-in hero-d4 mt-6">
              <ShowreelButton />
            </div>
          </div>
        </div>
      </div>

      {/* ── Layer 2: foreground dot grids (moves opposite = closest) ── */}
      <div
        data-depth="-20"
        data-ease="0.18"
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div
          className="absolute bottom-[12%] right-[7%] h-32 w-32 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(107 96 88 / 0.7) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div
          className="absolute top-[28%] left-[4%] h-20 w-20 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(107 96 88 / 0.7) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />
      </div>

      <PlayToggle paused={paused} onToggle={() => setPaused(!paused)} className="absolute bottom-4 left-6 z-10 md:left-12" />

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-10 right-6 flex flex-col items-center gap-3 md:right-12"
        aria-hidden
      >
        <motion.div
          animate={{ scaleY: [1, 0.25, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="h-12 w-px origin-top bg-muted"
        />
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted">
          SCROLL
        </span>
      </motion.div>
    </section>
  );
}
