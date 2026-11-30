"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { instagramHandle } from "@/lib/data";

const PROFILE_URL = `https://www.instagram.com/${instagramHandle}/`;
const SCRIPT_SRC = "https://www.instagram.com/embed.js";

// Instagram's official profile embed. It always shows the latest posts, so new
// ones appear without a rebuild. embed.js swaps the blockquote for an iframe;
// the link inside stays visible if the script is blocked.
const EMBED_HTML = `<blockquote class="instagram-media" data-instgrm-permalink="${PROFILE_URL}" data-instgrm-version="14"><a href="${PROFILE_URL}" target="_blank" rel="noopener noreferrer" style="display:block;padding:3rem 1rem">View @${instagramHandle} on Instagram ↗</a></blockquote>`;

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

export default function Instagram() {
  useEffect(() => {
    // The script is already there when coming back from another page
    if (window.instgrm) {
      window.instgrm.Embeds.process();
      return;
    }
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="instagram" className="border-t border-cream/5 bg-ink px-6 py-24 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="mb-4 font-mono text-[11px] tracking-[0.28em] text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          FROM INSTAGRAM
        </motion.p>

        <h2 className="mb-16 font-display text-3xl font-light italic text-cream md:text-5xl">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:text-ochre"
          >
            @{instagramHandle}
          </a>
        </h2>

        <div
          className="instagram-container mx-auto max-w-[937px] border border-cream/10 bg-ink text-center font-mono text-[11px] tracking-[0.18em] text-cream-2"
          dangerouslySetInnerHTML={{ __html: EMBED_HTML }}
        />
      </div>
    </section>
  );
}
