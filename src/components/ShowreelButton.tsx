"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/basePath";

const VIDEO_SRC = withBasePath("/videos/showreel.mp4");
const POSTER_SRC = withBasePath("/videos/showreel-poster.webp");

/** "Play showreel": opens the full film fullscreen with sound and controls. Nothing is requested until the click. */
export default function ShowreelButton() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const close = useCallback(() => {
    videoRef.current?.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const wrap = wrapRef.current;
    const scrollY = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    let wasFullscreen = false;
    wrap?.requestFullscreen?.().then(() => (wasFullscreen = true)).catch(() => {});
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    // In fullscreen the browser takes Esc itself, so leaving fullscreen closes the player too
    const onFs = () => {
      if (!document.fullscreenElement && wasFullscreen) close();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.documentElement.style.overflow = scrollY;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex items-center gap-3 border border-ochre/60 bg-ink/30 px-6 py-3 font-mono text-xs tracking-widest text-ochre backdrop-blur-sm transition-colors duration-300 hover:bg-ochre hover:text-ink"
      >
        <span aria-hidden className="text-[10px]">▶</span>
        PLAY SHOWREEL
      </button>

      {open && (
        <div
          ref={wrapRef}
          role="dialog"
          aria-modal="true"
          aria-label="Showreel"
          className="reel-modal fixed inset-0 z-[100001] flex items-center justify-center bg-black"
        >
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            preload="auto"
            autoPlay
            controls
            playsInline
            className="h-full w-full object-contain"
          />
          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label="Close showreel"
            className="absolute right-5 top-5 border border-cream/30 bg-black/60 px-4 py-2 font-mono text-[11px] tracking-[0.25em] text-cream transition-colors hover:border-ochre hover:text-ochre"
          >
            CLOSE ✕
          </button>
        </div>
      )}
    </>
  );
}
