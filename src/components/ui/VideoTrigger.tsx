import { localVideo, youtubeUrl } from "@/lib/videos";

/** Opens a video: the lightbox if it is hosted here, otherwise YouTube in a new tab. */
export function VideoTrigger({
  id,
  title,
  onPlay,
  className,
  children,
}: {
  id: string;
  title: string;
  onPlay: () => void;
  className: string;
  children: React.ReactNode;
}) {
  if (localVideo(id)) {
    return (
      <button type="button" onClick={onPlay} className={className} aria-label={`Play ${title}`}>
        {children}
      </button>
    );
  }
  return (
    <a
      href={youtubeUrl(id)}
      target="_blank"
      rel="noopener"
      className={className}
      aria-label={`${title} — opens on YouTube`}
    >
      {children}
    </a>
  );
}

export function YouTubeLabel({ id, className = "" }: { id: string; className?: string }) {
  if (localVideo(id)) return null;
  return (
    <span className={`block font-mono text-[10px] tracking-widest text-muted ${className}`}>
      OPENS ON YOUTUBE ↗
    </span>
  );
}
