/** Round play button drawn over a video thumbnail. Lights up when a `group` parent is hovered. */
export function PlayIcon({ large = false }: { large?: boolean }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
      <span
        className={`flex items-center justify-center rounded-full border border-cream/30 bg-black/40 backdrop-blur-sm transition-colors duration-300 group-hover:border-ochre ${
          large ? "h-20 w-20" : "h-12 w-12"
        }`}
      >
        <span
          className={`ml-1 border-y-transparent border-l-cream transition-colors duration-300 group-hover:border-l-ochre ${
            large ? "border-y-[11px] border-l-[18px]" : "border-y-[7px] border-l-[11px]"
          }`}
        />
      </span>
    </span>
  );
}
