"use client";

import { Modal } from "@/components/ui/Modal";
import { localVideo } from "@/lib/videos";

/**
 * Plays a YouTube video over the page. Nothing from YouTube's player loads
 * until it opens. `onClose` should be stable (useCallback).
 */
export function VideoLightbox({
  videoId,
  open,
  onClose,
  title = "Video",
}: {
  videoId: string | null;
  open: boolean;
  onClose: () => void;
  title?: string;
}) {
  const local = videoId ? localVideo(videoId) : null;

  return (
    <Modal
      open={open && videoId !== null}
      onClose={onClose}
      label={title}
      // 1280px wide, or less so that the 16:9 player fits short screens
      maxWidth="min(1280px, calc((100vh - 14rem) * 16 / 9))"
    >
      <div className="relative aspect-video border border-cream/10 bg-ink-2">
        {local ? (
          <video
            key={videoId}
            src={local.src}
            poster={local.poster}
            controls
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full bg-black"
          />
        ) : (
        <iframe
          key={videoId}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
        <p dir="auto" className="font-display font-light italic text-cream md:text-lg">
          {title}
        </p>
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] tracking-widest text-muted transition-colors hover:text-ochre"
        >
          OPEN ON YOUTUBE ↗
        </a>
      </div>
    </Modal>
  );
}
