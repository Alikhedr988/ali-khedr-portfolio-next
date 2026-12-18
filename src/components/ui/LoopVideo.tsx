"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  /** Small silent loop (720p, a few hundred KB) */
  src: string;
  poster: string;
  /** "idle": start after the page has loaded (hero). "near": start when the section is close to the screen. */
  start: "idle" | "near";
  /** Set by the visitor with <PlayToggle> */
  paused: boolean;
  className?: string;
};

const savesData = () =>
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/** Small pause/play button for a LoopVideo. Hidden with data saver on, where nothing plays. */
export function PlayToggle({ paused, onToggle, className = "" }: { paused: boolean; onToggle: () => void; className?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(!savesData()), []);
  if (!shown) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play background video" : "Pause background video"}
      className={`border border-cream/20 bg-ink/60 px-3 py-2 font-mono text-[10px] tracking-widest text-cream-2 transition-colors hover:border-ochre hover:text-ochre ${className}`}
    >
      {paused ? "▶ PLAY" : "❚❚ PAUSE"}
    </button>
  );
}

/**
 * Muted looping background video that stays light:
 * the file is only requested after load (or when near the screen), it pauses when off screen,
 * and only with data saver on is the poster shown instead.
 */
export default function LoopVideo({ src, poster, start, paused, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  // "near" videos only ask for their poster once the section is close, too
  const [posterOn, setPosterOn] = useState(start === "idle");
  const visible = useRef(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // The only place that calls play(), so the pause button is always respected
  const play = useCallback(() => {
    const video = ref.current;
    if (!video || !visible.current || pausedRef.current || !video.getAttribute("src")) return;
    video.muted = true; // autoplay is only allowed while muted
    video.play().catch(() => {});
  }, []);

  // If autoplay is refused, try again after the visitor interacts or comes back to the tab
  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchend", "visibilitychange"];
    events.forEach((e) => document.addEventListener(e, play));
    return () => events.forEach((e) => document.removeEventListener(e, play));
  }, [play]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = savesData();
    if (saveData && start === "idle") return;
    let cancelled = false;
    let io: IntersectionObserver | undefined;

    const watchVisibility = () => {
      io = new IntersectionObserver((entries) => {
        visible.current = entries[entries.length - 1].isIntersecting;
        if (visible.current) play();
        else video.pause();
      });
      io.observe(video);
    };

    if (start === "idle") {
      const go = () => {
        if (cancelled) return;
        setActive(true);
        watchVisibility();
      };
      const after = () => setTimeout(go, 150);
      if (document.readyState === "complete") after();
      else window.addEventListener("load", after, { once: true });
    } else {
      const near = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            near.disconnect();
            setPosterOn(true);
            if (saveData) return;
            setActive(true);
            watchVisibility();
          }
        },
        { rootMargin: "600px 0px" },
      );
      near.observe(video);
      io = near;
    }
    return () => {
      cancelled = true;
      io?.disconnect();
    };
  }, [start, play]);

  useEffect(() => {
    if (paused) ref.current?.pause();
    else play();
  }, [active, paused, play]);

  return (
    <video
      ref={ref}
      src={active ? src : undefined}
      poster={posterOn ? poster : undefined}
      preload={active ? "metadata" : "none"}
      muted
      onCanPlay={play}
      loop
      playsInline
      aria-hidden
      tabIndex={-1}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
