"use client";

import { useEffect, useRef, useState } from "react";
import { pointerEffectsAllowed, startPointerEngine } from "@/lib/pointer";

/** The custom cursor and the soft light that follows it. Does nothing on touch screens or with reduced motion. */
export default function PointerFX() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => setOn(pointerEffectsAllowed()), []);
  useEffect(() => {
    if (!on || !ref.current) return;
    return startPointerEngine(ref.current);
  }, [on]);

  if (!on) return null;
  return (
    <div ref={ref} id="fx" data-visible="false" aria-hidden>
      <div className="fx-glow" />
      <div className="fx-cursor">
        <div className="fx-ring" />
        <div className="fx-dot" />
      </div>
    </div>
  );
}
