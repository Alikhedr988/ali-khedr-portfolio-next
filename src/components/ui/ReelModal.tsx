"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/** Fullscreen player with sound and controls; Esc or the button closes it. Mount it only after a click, so nothing is requested before. */
export function ReelModal({ src, poster, label, onClose }: { src: string; poster: string; label: string; onClose: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const close = useCallback(() => {
    videoRef.current?.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    onClose();
  }, [onClose]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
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
      document.documentElement.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      opener?.focus({ preventScroll: true });
    };
  }, [close]);

  // A portal, because a transformed ancestor would trap position: fixed
  return createPortal(
    <div
      ref={wrapRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="reel-modal fixed inset-0 z-[100001] flex items-center justify-center bg-black"
    >
      <video ref={videoRef} src={src} poster={poster} preload="none" autoPlay controls playsInline className="h-full w-full object-contain" />
      <button
        type="button"
        onClick={close}
        autoFocus
        aria-label={`Close ${label}`}
        className="absolute right-5 top-5 border border-cream/30 bg-black/60 px-4 py-2 font-mono text-[11px] tracking-[0.25em] text-cream transition-colors hover:border-ochre hover:text-ochre"
      >
        CLOSE ✕
      </button>
    </div>,
    document.body,
  );
}
