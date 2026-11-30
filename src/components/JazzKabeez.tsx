"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { jazzKabeez } from "@/lib/data";
import { withBasePath } from "@/lib/basePath";
import { PlayIcon } from "@/components/ui/PlayIcon";
import { VideoLightbox } from "@/components/VideoLightbox";

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

export default function JazzKabeez() {
  const [active, setActive] = useState<{ id: string; title: string } | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section
      id="jazz-kabeez"
      className="border-t border-cream/5 bg-ink-2 px-6 py-24 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="mb-16 font-mono text-[11px] tracking-[0.28em] text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          JAZZ KABEEZ
        </motion.p>

        {/* Title and story */}
        <motion.div {...reveal} className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2
              className="font-display font-light italic leading-none text-cream"
              style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
            >
              Jazz Kabeez
            </h2>
            <p lang="ar" dir="rtl" className="mt-4 text-left text-4xl text-ochre">
              {jazzKabeez.arabicName}
            </p>
            <p className="mt-8 font-display text-lg font-light leading-relaxed text-cream">
              {jazzKabeez.intro}
            </p>
          </div>

          <div>
            {jazzKabeez.story.map((paragraph) => (
              <p key={paragraph} className="mb-6 font-display font-light leading-[1.85] text-cream-2">
                {paragraph}
              </p>
            ))}
            <dl className="grid gap-4 border-t border-cream/10 pt-8 sm:grid-cols-3">
              {jazzKabeez.details.map(({ label, value }) => (
                <div key={label}>
                  <dt className="mb-1 font-mono text-[9px] tracking-widest text-muted">
                    {label.toUpperCase()}
                  </dt>
                  <dd className="font-display font-light text-cream">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Posters */}
        <motion.div {...reveal} className="mt-20 grid grid-cols-2 items-center gap-4 md:grid-cols-3">
          {jazzKabeez.posters.map((poster) => (
            <figure
              key={poster.name}
              className={poster.width > poster.height ? "col-span-2" : undefined}
            >
              <Image
                src={poster.image}
                alt={`${poster.name} — Jazz Kabeez poster`}
                width={poster.width}
                height={poster.height}
                className="h-auto w-full"
              />
              <figcaption className="mt-2 font-mono text-[10px] tracking-widest text-muted">
                {poster.name.toUpperCase()}
              </figcaption>
            </figure>
          ))}
        </motion.div>

        {/* Performances */}
        <motion.div {...reveal} className="mt-20">
          <h3 className="mb-6 font-display text-xl font-light italic text-cream md:text-2xl">
            Performances
          </h3>
          <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {jazzKabeez.videos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActive(video)}
                className="group block text-left"
                aria-label={`Play ${video.title}`}
              >
                <div className="relative aspect-video overflow-hidden border border-cream/5 bg-ink-2 transition-colors duration-500 group-hover:border-ochre/25">
                  <Image
                    src={withBasePath(`/images/videos/${video.id}.jpg`)}
                    alt=""
                    fill
                    className="object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <PlayIcon />
                </div>
                <p
                  dir="auto"
                  className="mt-3 text-left font-display font-light leading-snug text-cream-2 transition-colors duration-300 group-hover:text-ochre"
                >
                  {video.title}
                </p>
              </button>
            ))}
          </div>
          <a
            href={jazzKabeez.albumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-block border border-ochre/40 px-6 py-4 font-mono text-[11px] tracking-[0.28em] text-cream transition-colors duration-300 hover:border-ochre hover:text-ochre"
          >
            LISTEN TO THE HIJAZZ HARB ALBUM ↗
          </a>
        </motion.div>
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
