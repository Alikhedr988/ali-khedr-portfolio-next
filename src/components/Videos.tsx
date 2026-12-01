"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { videoSections } from "@/lib/data";
import { withBasePath } from "@/lib/basePath";
import { TiltCard } from "@/components/ui/TiltCard";
import { PlayIcon } from "@/components/ui/PlayIcon";
import { VideoLightbox } from "@/components/VideoLightbox";
import { VideoTrigger, YouTubeLabel } from "@/components/ui/VideoTrigger";

type Video = { id: string; title: string };

function VideoCard({ video, onOpen }: { video: Video; onOpen: (video: Video) => void }) {
  return (
    <VideoTrigger
      id={video.id}
      title={video.title}
      onPlay={() => onOpen(video)}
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
          <YouTubeLabel id={video.id} className="mt-2" />
        </div>
      </TiltCard>
    </VideoTrigger>
  );
}

export default function Videos() {
  const [active, setActive] = useState<Video | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="videos" className="border-t border-cream/5 px-6 py-24 md:px-12 md:py-32">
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
          {videoSections.map((section) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <h3 className="mb-6 font-display text-xl font-light italic text-cream md:text-2xl">
                {section.category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {section.videos.map((video) => (
                  <VideoCard key={video.id} video={video} onOpen={setActive} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <VideoLightbox
        videoId={active?.id ?? null}
        title={active?.title}
        open={active !== null}
        onClose={close}
      />
    </section>
  );
}
