"use client";

import { Modal } from "@/components/ui/Modal";
import { localVideo } from "@/lib/videos";

/** Plays a video hosted on this site over the page. `onClose` should be stable (useCallback). */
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
      open={open && local !== null}
      onClose={onClose}
      label={title}
      // 1280px wide, or less so that the 16:9 player fits short screens
      maxWidth="min(1280px, calc((100vh - 14rem) * 16 / 9))"
    >
      {local && (
        <video
          key={videoId}
          src={local.src}
          poster={local.poster}
          controls
          playsInline
          preload="none"
          className="aspect-video w-full border border-cream/10 bg-black"
        />
      )}
      <p dir="auto" className="mt-4 font-display font-light italic text-cream md:text-lg">
        {title}
      </p>
    </Modal>
  );
}
