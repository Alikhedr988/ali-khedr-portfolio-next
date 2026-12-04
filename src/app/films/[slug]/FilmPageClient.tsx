"use client";

import Image from "@/components/ui/Img";
import Link from "next/link";
import { motion } from "framer-motion";
import { films as allFilms, type Film } from "@/lib/films";
import { PlayIcon } from "@/components/ui/PlayIcon";
import { YouTubeLabel } from "@/components/ui/VideoTrigger";
import { localVideo, youtubeUrl } from "@/lib/videos";

function gallerySpan(i: number) {
  const pattern = [2, 1, 1, 2, 1, 1];
  return pattern[i % pattern.length];
}

export default function FilmPageClient({ film }: { film: Film }) {
  const thumb = `https://img.youtube.com/vi/${film.trailerId}/maxresdefault.jpg`;
  // The banner is dimmed to 35%, so the smaller 640 px thumbnail is enough and saves bandwidth
  const bannerThumb = `https://img.youtube.com/vi/${film.trailerId}/sddefault.jpg`;
  const local = film.trailerId ? localVideo(film.trailerId) : null;

  return (
    <>
      {/* ── Curtain reveal ───────────────────────────────────────────── */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[99999] bg-ink"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        aria-hidden
      />

      {/* ── Back nav ─────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12"
      >
        <Link
          href="/#films"
          className="font-mono text-[11px] tracking-[0.28em] text-cream/50 transition-colors hover:text-ochre"
        >
          ← FILMS
        </Link>
        <Link
          href="/"
          className="font-display italic text-cream/70 text-sm transition-colors hover:text-ochre"
        >
          Ali AlSheikh
        </Link>
      </motion.nav>

      {/* ── Hero — banner when there is a trailer, otherwise the poster ── */}
      {film.trailerId ? (
          <section className="relative h-[75vh] min-h-[500px] w-full overflow-hidden bg-ink">
            {/* YouTube thumbnail as static background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bannerThumb}
              alt=""
              aria-hidden
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />

            {/* Overlays */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(12,10,8,0.88)_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />

            {/* Film title */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
              className="absolute bottom-16 left-6 right-6 md:left-12 md:right-32"
            >
              {film.status && (
                <p className="mb-5 mr-3 inline-block border border-ochre bg-ink/70 px-4 py-3 font-mono text-[11px] tracking-[0.2em] text-ochre backdrop-blur-sm md:text-xs">
                  {film.status.toUpperCase()}
                </p>
              )}
              {film.awards?.map((award) => (
                <p
                  key={award}
                  className="mb-5 inline-block border border-ochre bg-ink/70 px-4 py-3 font-mono text-[11px] tracking-[0.2em] text-ochre backdrop-blur-sm md:text-xs"
                >
                  ★ {award.toUpperCase()}
                </p>
              ))}
              <h1
                className="font-display font-light italic leading-none text-cream"
                style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
              >
                {film.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 md:gap-6">
                {film.roles.map((role) => (
                  <span key={role} className="font-mono text-[11px] tracking-[0.25em] text-ochre">
                    {role}
                  </span>
                ))}
                <span className="font-mono text-[11px] tracking-[0.25em] text-cream/30">
                  {film.year}
                </span>
              </div>
              {film.externalLinks && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {film.externalLinks.map((link, i) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`border px-5 py-4 font-mono text-[11px] tracking-[0.22em] transition-colors duration-300 ${
                        i === 0
                          ? "border-ochre bg-ochre text-ink hover:bg-transparent hover:text-ochre"
                          : "border-ochre/60 bg-ink/60 text-cream hover:border-ochre hover:text-ochre"
                      }`}
                    >
                      {link.label.toUpperCase()} ↗
                    </a>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Scroll cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`absolute bottom-16 right-6 flex-col items-center gap-3 md:right-12 ${film.externalLinks ? "hidden md:flex" : "flex"}`}
              aria-hidden
            >
              <motion.div
                animate={{ scaleY: [1, 0.25, 1] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="h-10 w-px origin-top bg-muted"
              />
              <span className="font-mono text-[9px] tracking-[0.3em] text-muted">SCROLL</span>
            </motion.div>
          </section>
      ) : (
        <section className="bg-ink px-6 pb-8 pt-28 md:px-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
            {film.poster && (
              <div className="relative mx-auto aspect-[2/3] w-[min(100%,50vh)] overflow-hidden border border-cream/10 bg-ink-2 md:mx-0 md:w-[min(36vw,52vh)]">
                <Image
                  src={film.poster}
                  alt={`${film.title} — poster`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 36vw"
                />
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {film.status && (
                <p className="mb-6 inline-block border border-ochre bg-ochre/10 px-4 py-3 font-mono text-[11px] tracking-[0.2em] text-ochre md:text-xs">
                  {film.status.toUpperCase()}
                </p>
              )}
              <h1
                className="font-display font-light italic leading-none text-cream"
                style={{ fontSize: "clamp(3.2rem, 8vw, 7rem)" }}
              >
                {film.title}
              </h1>
              {film.arabicTitle && (
                <p lang="ar" dir="rtl" className="mt-4 text-left text-4xl text-ochre md:text-5xl">
                  {film.arabicTitle}
                </p>
              )}
              {film.subtitle && (
                <p className="mt-5 font-display text-xl font-light text-cream-2 md:text-2xl">
                  {film.subtitle}
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-4 md:gap-6">
                {film.roles.map((role) => (
                  <span key={role} className="font-mono text-[11px] tracking-[0.25em] text-ochre">
                    {role}
                  </span>
                ))}
                <span className="font-mono text-[11px] tracking-[0.25em] text-cream/30">{film.year}</span>
              </div>
              {film.production && (
                <p className="mt-8 border-t border-cream/10 pt-6 font-display font-light italic text-cream-2">
                  {film.production}
                </p>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Description ──────────────────────────────────────────────── */}
      <section className="bg-ink px-6 pt-16 md:px-12 md:pt-20">
        <div
          className={`mx-auto max-w-7xl ${
            film.poster && film.trailerId ? "grid grid-cols-1 items-start gap-12 md:grid-cols-[auto_1fr] md:gap-16" : ""
          }`}
        >
          {/* Poster — same 2:3 frame on every film, never taller than 75% of the screen */}
          {film.poster && film.trailerId && (
            <motion.div
              className="relative mx-auto aspect-[2/3] w-[min(100%,50vh)] overflow-hidden border border-cream/10 bg-ink-2 md:mx-0 md:w-[min(36vw,50vh)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <Image
                src={film.poster}
                alt={`${film.title} — poster`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 36vw"
              />
            </motion.div>
          )}
          <motion.div
            className="max-w-2xl space-y-6 font-display font-light leading-relaxed text-cream-2 md:text-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          >
            {(film.longDescription ?? [film.description]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Video player — full controls, no mute ────────────────────── */}
      {film.trailerId && (
        <section className="bg-ink px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-7xl">
            <motion.p
              className="mb-8 font-mono text-[11px] tracking-[0.28em] text-muted"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              WATCH
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {local ? (
                <>
                  <video
                    src={local.src}
                    poster={local.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={`${film.title} video`}
                    className="aspect-video w-full border border-cream/5 bg-black"
                  />
                  <a
                    href={youtubeUrl(film.trailerId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-mono text-[10px] tracking-widest text-muted transition-colors duration-300 hover:text-ochre"
                  >
                    ALSO ON YOUTUBE ↗
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={youtubeUrl(film.trailerId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-video w-full overflow-hidden border border-cream/5 bg-ink-2 transition-colors duration-500 hover:border-ochre/25"
                    aria-label={`${film.title} — watch on YouTube`}
                  >
                    <Image
                      src={thumb}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover opacity-70 transition-all duration-700 group-hover:scale-[1.025] group-hover:opacity-100"
                    />
                    <PlayIcon large />
                  </a>
                  <YouTubeLabel className="mt-4" />
                </>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Stills gallery ────────────────────────────────────────────── */}
      {film.stills.length > 0 && (
        <section className="bg-ink px-6 py-20 md:px-12 md:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.p
              className="mb-12 font-mono text-[11px] tracking-[0.28em] text-muted"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              STILLS
            </motion.p>

            <div className="grid grid-cols-2 gap-2">
              {film.stills.map((src, i) => {
                const span = gallerySpan(i);
                const isWide = span === 2;
                return (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: (i % 3) * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                    className={`relative overflow-hidden ${isWide ? "col-span-2" : "col-span-1"}`}
                    style={{ aspectRatio: isWide ? "16 / 7" : "4 / 3" }}
                  >
                    <Image
                      src={src}
                      alt={`${film.title} — still ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      sizes={isWide ? "100vw" : "(max-width: 768px) 50vw, 600px"}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Credits ───────────────────────────────────────────────────── */}
      <section className="bg-ink px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl border-t border-cream/5 pt-16">
          <motion.p
            className="mb-10 font-mono text-[11px] tracking-[0.28em] text-muted"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            CREDITS
          </motion.p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            {film.roles.map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i, 3) * 0.1, duration: 0.5 }}
              >
                <p className="mb-1 font-mono text-[10px] tracking-widest text-muted">
                  {role.toUpperCase()}
                </p>
                <p className="font-display font-light text-cream">Ali AlSheikh</p>
              </motion.div>
            ))}
          </div>

          {film.production && (
            <p className="mt-10 font-display font-light italic text-cream-2">{film.production}</p>
          )}

          {film.credits && (
            <div className="mt-16 border-t border-cream/5 pt-12">
              <p className="mb-3 font-mono text-[11px] tracking-[0.28em] text-muted">
                THE TEAM
              </p>
              <p className="mb-10 max-w-2xl font-display font-light leading-relaxed text-cream-2">
                A collaborative project by the Outriders team. Credits as listed on the multimedia story:
              </p>
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {film.credits.map((credit) => (
                  <div key={credit.label}>
                    <dt className="mb-1 font-mono text-[10px] tracking-widest text-muted">
                      {credit.label.toUpperCase()}
                    </dt>
                    <dd className="font-display font-light text-cream">{credit.names}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* ── Footer nav ───────────────────────────────────────────────── */}
      <div className="bg-ink border-t border-cream/5 px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/#films"
            className="font-mono text-[11px] tracking-widest text-muted transition-colors hover:text-cream"
          >
            ← ALL FILMS
          </Link>
          {(() => {
            const idx = allFilms.findIndex((f) => f.slug === film.slug);
            const next = allFilms[(idx + 1) % allFilms.length];
            return (
              <Link
                href={`/films/${next.slug}`}
                className="group flex items-center gap-3 font-mono text-[11px] tracking-widest text-muted transition-colors hover:text-ochre"
              >
                NEXT: {next.title.toUpperCase()}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            );
          })()}
        </div>
      </div>
    </>
  );
}
