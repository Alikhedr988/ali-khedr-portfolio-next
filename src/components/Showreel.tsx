"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { withBasePath } from "@/lib/basePath";

const VIDEO_SRC = withBasePath("/videos/showreel.mp4");
// 8 s, silent, 720p, under 1 MB: the background. The full showreel is only requested on click.
const LOOP_SRC = withBasePath("/videos/showreel-loop.mp4");
const POSTER_SRC = withBasePath("/videos/showreel-poster.webp");

// iPhone Safari has no video.requestFullscreen()
type IOSVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

export default function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // The file is large, so it is only requested once the section is close to the screen
  const [load, setLoad] = useState(false);
  // false: muted looping background. true: sound and controls.
  const [watching, setWatching] = useState(false);
  // The viewer asked for the full showreel
  const [full, setFull] = useState(false);
  // Data saver, a slow connection or reduced motion: show the poster only, no autoplay
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    setLite(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !!conn?.saveData ||
        ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? ""),
    );
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // One callback can carry several queued entries, so check all of them
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Once a viewer scrolls away, go back to the silent background loop
  useEffect(() => {
    const section = sectionRef.current;
    if (!watching || !section) return;
    const observer = new IntersectionObserver((entries) => {
      const video = videoRef.current as IOSVideo | null;
      // The last entry is the current position
      if (!video || entries[entries.length - 1].isIntersecting) return;
      if (document.fullscreenElement || video.webkitDisplayingFullscreen) return;
      // Back to the small silent loop (or the poster) instead of keeping the full film running
      video.muted = true;
      if (lite) {
        video.removeAttribute("src");
        video.load();
      } else {
        video.src = LOOP_SRC;
        video.play().catch(() => {});
      }
      setFull(false);
      setWatching(false);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [watching, lite]);

  const watch = () => {
    const video = videoRef.current as IOSVideo | null;
    if (!video) return;
    setLoad(true);
    setFull(true);
    // Everything here must run inside the click, or the browser refuses sound and fullscreen
    if (video.getAttribute("src") !== VIDEO_SRC) video.src = VIDEO_SRC;
    video.preload = "auto";
    video.muted = false;
    video.controls = true;
    video.play().catch(() => {});
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.();
    setWatching(true);
  };

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden border-t border-cream/5">
      {/* While watching, the frame sits below the navbar and is shown uncropped */}
      <div className={watching ? "absolute inset-x-0 bottom-0 top-16 bg-black" : "absolute inset-0"}>
        <video
          ref={videoRef}
          src={full ? VIDEO_SRC : load && !lite ? LOOP_SRC : undefined}
          poster={load ? POSTER_SRC : undefined}
          preload={load && !lite && !full ? "metadata" : "none"}
          autoPlay={!lite}
          muted={!watching}
          loop
          playsInline
          controls={watching}
          className={`h-full w-full ${watching ? "object-contain" : "object-cover"}`}
        />
      </div>

      {!watching && (
        <>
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
            onClick={watch}
            className="absolute inset-0 w-full"
            aria-label="Watch the showreel with sound"
          />
        </>
      )}
    </section>
  );
}
