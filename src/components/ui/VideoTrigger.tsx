import { youtubeUrl } from "@/lib/videos";

/** A card that opens the video on YouTube in a new tab. */
export function VideoTrigger({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={youtubeUrl(id)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`${title} — watch on YouTube`}
    >
      {children}
    </a>
  );
}

export function YouTubeLabel({ className = "" }: { className?: string }) {
  return (
    <span className={`block font-mono text-[10px] tracking-widest text-muted ${className}`}>
      WATCH ON YOUTUBE ↗
    </span>
  );
}
