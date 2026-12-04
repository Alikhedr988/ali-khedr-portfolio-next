import { withBasePath } from "@/lib/basePath";

/**
 * The warm, grainy corner glow behind the hero and the films section.
 * Pure CSS: four soft radial gradients (olive-gold and red at two opposite corners) plus the shared noise tile
 * blended over them, so it is the same look as the old WebGL shader without any script, canvas or per-frame work.
 */
export function GradientBackground({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`haze absolute inset-0 -z-10 overflow-hidden ${className}`}
      style={{ ["--noise" as string]: `url(${withBasePath("/textures/noise.webp")})` }}
    />
  );
}
