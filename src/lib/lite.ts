/** Data saver, a slow connection or reduced motion: show posters only, never autoplay video. */
export function isLite(): boolean {
  if (typeof window === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !!conn?.saveData ||
    ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? "")
  );
}
