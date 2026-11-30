"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

export type LightboxVideo = { id: string; title: string };

/**
 * Plays a YouTube video over the page. Closes with the button, Esc or a click
 * outside. `onClose` should be stable (useCallback).
 */
export function Lightbox({ video, onClose }: { video: LightboxVideo | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = video !== null;

  // The portal needs document.body, which doesn't exist during the static build
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 px-4 py-20 backdrop-blur-md md:px-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 border border-cream/20 px-4 py-3 font-mono text-[11px] tracking-[0.28em] text-cream transition-colors duration-300 hover:border-ochre hover:text-ochre"
          >
            CLOSE ✕
          </button>

          <motion.div
            className="w-full"
            // Keeps the 16:9 player and its caption inside short screens too
            style={{ maxWidth: "min(64rem, calc((100vh - 14rem) * 16 / 9))" }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="relative aspect-video border border-cream/10 bg-black">
              <iframe
                key={video.id}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                title={video.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
              <p dir="auto" className="font-display font-light italic text-cream md:text-lg">
                {video.title}
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-widest text-muted transition-colors hover:text-ochre"
              >
                OPEN ON YOUTUBE ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
