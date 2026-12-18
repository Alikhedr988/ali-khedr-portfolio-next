"use client";

import { useCallback, useState } from "react";
import { ReelModal } from "@/components/ui/ReelModal";
import { withBasePath } from "@/lib/basePath";

/** "Play showreel": opens the full film fullscreen with sound and controls. */
export default function ShowreelButton() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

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
        <ReelModal
          src={withBasePath("/videos/showreel.mp4")}
          poster={withBasePath("/videos/showreel-poster.webp")}
          label="Showreel"
          onClose={close}
        />
      )}
    </>
  );
}
