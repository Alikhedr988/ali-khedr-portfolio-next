"use client";

import { useEffect, useState } from "react";
import { withBasePath } from "@/lib/basePath";

/**
 * Film grain over every page: one small noise tile on one fixed layer, stepped at 10 fps on the compositor.
 * Always visible. Reduced motion freezes it in CSS; data saver and slow connections only stop it moving.
 */
export default function GrainOverlay() {
  const [still, setStill] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    setStill(!!conn?.saveData || ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? ""));
  }, []);

  return (
    <div
      aria-hidden="true"
      data-still={still ? "" : undefined}
      className="grain pointer-events-none fixed inset-[-50%] z-[9999]"
      style={{ backgroundImage: `url(${withBasePath("/textures/grain.webp")})` }}
    />
  );
}
