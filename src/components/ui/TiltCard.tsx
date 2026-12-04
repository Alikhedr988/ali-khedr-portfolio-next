/** Card frame shared by films and videos. The pointer engine (src/lib/pointer.ts) tilts it. */
export function TiltCard({
  children,
  tilt = 13,
  className = "",
}: {
  children: React.ReactNode;
  /** Maximum rotation in degrees */
  tilt?: number;
  className?: string;
}) {
  return (
    <div
      data-fx
      data-tilt={tilt}
      className={`fx-card group relative border border-cream/5 bg-ink-2 transition-colors duration-500 hover:border-ochre/25 ${className}`}
    >
      {/* Top edge accent line */}
      <div className="absolute inset-x-0 top-0 z-20 h-px w-0 bg-ochre transition-all duration-500 group-hover:w-full" />

      {children}
    </div>
  );
}
