"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

/**
 * The lightbox shell shared by Instagram and YouTube. Closes with the button,
 * Esc or a click outside. `onClose` should be stable (useCallback).
 */
export function Modal({
  open,
  onClose,
  label,
  maxWidth,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  /** CSS max-width of the panel */
  maxWidth: string;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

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
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink/95 px-4 py-20 backdrop-blur-xl md:px-12"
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
            style={{ maxWidth }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
