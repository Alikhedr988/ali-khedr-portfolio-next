"use client";

import { useCallback, useState } from "react";
import LoopVideo, { PlayToggle } from "@/components/ui/LoopVideo";
import { ReelModal } from "@/components/ui/ReelModal";
import Image from "@/components/ui/Img";
import { motion } from "framer-motion";
import { videoSections } from "@/lib/data";
import { withBasePath } from "@/lib/basePath";
import { TiltCard } from "@/components/ui/TiltCard";
import { PlayIcon } from "@/components/ui/PlayIcon";
import { VideoTrigger, YouTubeLabel } from "@/components/ui/VideoTrigger";

type Video = { id: string; title: string };

function VideoCard({ video }: { video: Video }) {
  return (
    <VideoTrigger
      id={video.id}
      title={video.title}
      className="block h-full w-full text-left"
    >
      <TiltCard className="h-full">
        <div className="relative aspect-video overflow-hidden bg-ink">
          <Image
            src={withBasePath(`/images/videos/${video.id}.jpg`)}
            alt=""
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(12,10,8,0.5)]" />
          <PlayIcon />
        </div>
        <div className="relative z-10 px-5 py-5">
          <p
            dir="auto"
            className="text-left font-display text-lg font-light italic leading-snug text-cream transition-colors duration-300 group-hover:text-ochre"
          >
            {video.title}
          </p>
          <YouTubeLabel className="mt-2" />
        </div>
      </TiltCard>
    </VideoTrigger>
  );
}

/** The "When I Saw the Sea" reel as a full-width banner behind a category heading. Click for sound. */
function SeaBanner({ heading }: { heading: string }) {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const poster = withBasePath("/videos/sea-poster.webp");

  return (
    <div className="relative mx-[calc(50%-50vw)] mb-6 h-[60vh] min-h-[320px] overflow-hidden bg-black">
      <LoopVideo src={withBasePath("/videos/sea-loop.mp4")} poster={poster} start="near" paused={paused || open} />
      {/* Shade only the strip behind the heading; the rest of the film stays bright */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Play the When I Saw the Sea reel with sound"
        className="group absolute inset-0 w-full"
      >
        <PlayIcon large />
      </button>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-6 md:px-12">
        <h3 className="mx-auto max-w-7xl font-display text-xl font-light italic text-cream md:text-2xl">{heading}</h3>
      </div>
      <PlayToggle paused={paused} onToggle={() => setPaused(!paused)} className="absolute right-4 top-4" />
      {open && (
        <ReelModal src={withBasePath("/videos/sea-reel.mp4")} poster={poster} label="When I Saw the Sea reel" onClose={close} />
      )}
    </div>
  );
}

export default function Videos() {
  return (
    <section id="videos" className="overflow-x-clip border-t border-cream/5 px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="mb-16 font-mono text-[11px] tracking-[0.28em] text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          VIDEOS
        </motion.p>

        <div className="flex flex-col gap-16">
          {videoSections.map((section, i) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {i === 0 ? (
                <SeaBanner heading={section.category} />
              ) : (
                <h3 className="mb-6 font-display text-xl font-light italic text-cream md:text-2xl">
                  {section.category}
                </h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {section.videos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
