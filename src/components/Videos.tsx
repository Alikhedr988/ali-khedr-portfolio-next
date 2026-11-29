"use client";

import { motion } from "framer-motion";
import { videoSections } from "@/lib/data";
import { VideoLinkCard } from "@/components/ui/VideoLinkCard";

export default function Videos() {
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

        <div className="flex flex-col gap-14">
          {videoSections.map((section) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <h3 className="mb-5 font-display text-xl font-light italic text-cream md:text-2xl">
                {section.category}
              </h3>
              {/* One horizontally scrollable row per category */}
              <div className="flex snap-x gap-4 overflow-x-auto pb-3">
                {section.videos.map((video) => (
                  <div key={video.id} className="w-[80%] shrink-0 snap-start sm:w-80 lg:w-96">
                    <VideoLinkCard id={video.id} title={video.title} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
