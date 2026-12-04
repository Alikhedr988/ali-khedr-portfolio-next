"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { pointerEffectsAllowed } from "@/lib/pointer";

// The shader library is a separate chunk that is only downloaded when it will actually be shown
const ShaderGradient = dynamic(() => import("./shader-gradient"), { ssr: false });

/** Warm gradient background. WebGL on a desktop with a fast connection, a plain CSS gradient everywhere else. */
export function GradientBackground() {
  const [shader, setShader] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const capable =
      pointerEffectsAllowed() && !conn?.saveData && !["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? "");
    if (!capable) return;
    // Let the page paint first
    const t = setTimeout(() => setShader(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="absolute inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse at 15% 10%, hsl(14 100% 57% / 0.6), transparent 60%), radial-gradient(ellipse at 90% 95%, hsl(340 82% 52% / 0.5), transparent 55%), radial-gradient(ellipse at 65% 35%, hsl(45 100% 51% / 0.28), transparent 50%), #000",
      }}
    >
      {shader && <ShaderGradient />}
    </div>
  );
}
