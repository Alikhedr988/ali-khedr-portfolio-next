"use client";

import { useEffect, useRef, useState } from "react";
import { isLite } from "@/lib/lite";

type Props = {
  /** Small silent loop (720p, a few hundred KB) */
  src: string;
  poster: string;
  /** "idle": start after the page has loaded (hero). "near": start when the section is close to the screen. */
  start: "idle" | "near";
  className?: string;
};

/**
 * Muted looping background video that stays light:
 * the file is only requested after load (or when near the screen), it pauses when off screen,
 * and with data saver, a slow connection or reduced motion only the poster is shown.
 */
export default function LoopVideo({ src, poster, start, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  // "near" videos only ask for their poster once the section is close, too
  const [posterOn, setPosterOn] = useState(start === "idle");
  const visible = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const lite = isLite();
    if (lite && start === "idle") return;
    let cancelled = false;
    let io: IntersectionObserver | undefined;

    const play = () => {
      if (visible.current && video.getAttribute("src")) video.play().catch(() => {});
    };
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
            if (lite) return;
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
  }, [start]);

  // Once the file is attached, play it if it is on screen
  useEffect(() => {
    const video = ref.current;
    if (active && video && visible.current) video.play().catch(() => {});
  }, [active]);

  return (
    <video
      ref={ref}
      src={active ? src : undefined}
      poster={posterOn ? poster : undefined}
      preload={active ? "metadata" : "none"}
      muted
      loop
      playsInline
      aria-hidden
      tabIndex={-1}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
