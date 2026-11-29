"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const SHOWREEL_ID = "oUT55Mi2pZY";
const EMBED = `https://www.youtube-nocookie.com/embed/${SHOWREEL_ID}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`;
const BACKGROUND_SRC = `${EMBED}&autoplay=1&mute=1&loop=1&playlist=${SHOWREEL_ID}&controls=0`;
const PLAYER_SRC = `${EMBED}&autoplay=1`;
const ALLOW = "autoplay; encrypted-media; fullscreen; picture-in-picture";

export default function Showreel() {
  // false: muted looping background. true: full player with sound and controls.
  const [watching, setWatching] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden border-t border-cream/5">
      {watching ? (
        // Fitted to the section so YouTube's controls and fullscreen button stay on screen
        <iframe
          key="player"
          src={PLAYER_SRC}
          title="Showreel"
          className="absolute inset-x-0 bottom-0 top-16 h-[calc(100%-4rem)] w-full"
          allow={ALLOW}
          allowFullScreen
        />
      ) : (
        <>
          {/* Muted looping background video, cropped to cover the section */}
          <div className="pointer-events-none absolute inset-0">
            <iframe
              key="background"
              src={BACKGROUND_SRC}
              title="Showreel preview"
              tabIndex={-1}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                width: "max(100vw, calc(100vh * 16 / 9))",
                height: "max(100vh, calc(100vw * 9 / 16))",
              }}
              allow={ALLOW}
            />
          </div>

          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Gradient fade into the next section */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

          {/* Content */}
          <div className="relative flex h-full flex-col justify-end px-6 pb-20 md:px-12 md:pb-28">
            <div className="mx-auto w-full max-w-7xl">
              <motion.p
                className="mb-4 font-mono text-[11px] tracking-[0.28em] text-muted"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                SHOWREEL
              </motion.p>

              <motion.h2
                className="font-display font-light italic leading-none text-cream"
                style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
              >
                The Work
              </motion.h2>

              <p className="mt-6 font-mono text-[11px] tracking-[0.28em] text-ochre">
                ▶ CLICK TO WATCH WITH SOUND
              </p>
            </div>
          </div>

          {/* Click anywhere on the section to take over playback */}
          <button
            type="button"
            onClick={() => setWatching(true)}
            className="absolute inset-0 w-full"
            aria-label="Watch the showreel with sound"
          />
        </>
      )}
    </section>
  );
}
