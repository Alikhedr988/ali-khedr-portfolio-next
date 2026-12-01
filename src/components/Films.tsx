"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { films, ytThumb, type Film } from "@/lib/films";
import { GradientBackground } from "@/components/ui/paper-design-shader-background";
import { TiltCard } from "@/components/ui/TiltCard";

// ── Film poster card ──────────────────────────────────────────────────────────

function FilmCard({ film, index }: { film: Film; index: number }) {
  const poster = film.poster ?? ytThumb(film.trailerId ?? "");
  const badges = [...(film.status ? [film.status] : []), ...(film.awards ?? []).map((a) => `★ ${a}`)];

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.11, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <Link href={`/films/${film.slug}`} className="block h-full">
        <TiltCard className="h-full">
          {/* ── POSTER — fills full card width, 2:3 aspect, no padding ── */}
          <div className="relative overflow-hidden bg-ink" style={{ aspectRatio: "2 / 3" }}>
            <Image
              src={poster}
              alt={`${film.title} — poster`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              priority={index < 2}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(12,10,8,0.5)]" />
          </div>

          {/* ── META — below the poster ── */}
          <div className="relative z-10 flex items-start justify-between px-5 py-5 md:px-7 md:py-6">
            <div>
              <p className="mb-1.5 font-mono text-[10px] tracking-[0.3em] text-ochre">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3
                className="font-display font-light italic leading-tight text-cream transition-colors duration-300 group-hover:text-ochre"
                style={{ fontSize: "clamp(1.4rem, 3.5vw, 2.4rem)" }}
              >
                {film.title}
              </h3>
              <p className="mt-1 font-mono text-[10px] tracking-widest text-cream/40">
                {film.roles.join(" · ")}
              </p>
              {badges.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className="border border-ochre/60 bg-ochre/10 px-2 py-1.5 font-mono text-[9px] tracking-[0.18em] text-ochre md:text-[10px]"
                    >
                      {badge.toUpperCase()}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <span className="shrink-0 pt-0.5 font-mono text-xs text-muted transition-colors duration-300 group-hover:text-ochre">
              {film.year}
            </span>
          </div>
        </TiltCard>
      </Link>
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function Films() {
  return (
    <section
      id="films"
      className="relative overflow-hidden border-t border-cream/5 px-6 py-24 md:px-12 md:py-32"
    >
      {/* Paper Design gradient — warm cinematic glow */}
      <GradientBackground />
      {/* Dark overlay so posters remain readable */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.p
          className="mb-16 font-mono text-[11px] tracking-[0.28em] text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          [ 01 ] FILMS
        </motion.p>

        {/* 2-column grid — no gap, no padding, posters flush edge-to-edge */}
        <div className="grid grid-cols-2">
          {films.map((film, i) => (
            <FilmCard key={film.slug} film={film} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
