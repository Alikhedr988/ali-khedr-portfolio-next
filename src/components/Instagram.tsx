"use client";

import { useCallback, useState } from "react";
import Image from "@/components/ui/Img";
import { motion } from "framer-motion";
import { instagramHandle } from "@/lib/data";
import { instagramPosts, instagramPostId, type InstagramPost } from "@/lib/instagram";
import { withBasePath } from "@/lib/basePath";
import { Modal } from "@/components/ui/Modal";

const PROFILE_URL = `https://www.instagram.com/${instagramHandle}/`;

function PostCard({
  post,
  number,
  onOpen,
}: {
  post: InstagramPost;
  number: number;
  onOpen: (post: InstagramPost) => void;
}) {
  const ready = instagramPostId(post.postUrl) !== null;

  return (
    <button
      type="button"
      onClick={() => onOpen(post)}
      disabled={!ready}
      aria-label={ready ? post.caption || `Open Instagram post ${number}` : `Instagram post ${number}, coming soon`}
      className="group relative block aspect-square w-full overflow-hidden border border-cream/10 bg-ink-2 transition-colors duration-500 enabled:hover:border-ochre/40"
    >
      <Image
        src={withBasePath(post.thumbnailPath)}
        alt={post.caption}
        fill
        className="object-cover transition-transform duration-500 group-enabled:group-hover:scale-[1.03]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
      />
      {!ready && (
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[0.28em] text-muted">
          {String(number).padStart(2, "0")} · COMING SOON
        </span>
      )}
      {post.isVideo && (
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-ink/60 backdrop-blur-sm transition-colors duration-300 group-hover:border-ochre">
            <span className="ml-1 border-y-[7px] border-l-[11px] border-y-transparent border-l-cream transition-colors duration-300 group-hover:border-l-ochre" />
          </span>
        </span>
      )}
    </button>
  );
}

export default function Instagram() {
  const [active, setActive] = useState<InstagramPost | null>(null);
  const close = useCallback(() => setActive(null), []);
  const activeId = active ? instagramPostId(active.postUrl) : null;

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

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {instagramPosts.map((post, i) => (
            <PostCard key={post.thumbnailPath} post={post} number={i + 1} onOpen={setActive} />
          ))}
        </div>
      </div>

      <Modal
        open={activeId !== null}
        onClose={close}
        label={active?.caption || "Instagram post"}
        maxWidth="540px"
      >
        {activeId && (
          <div className="border border-cream/10 bg-ink-2">
            <iframe
              key={activeId}
              src={`https://www.instagram.com/p/${activeId}/embed`}
              title={active?.caption || "Instagram post"}
              className="block h-[calc(100vh-14rem)] max-h-[760px] w-full"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
            <div className="flex justify-end px-4 py-3">
              <a
                href={active?.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-widest text-muted transition-colors hover:text-ochre"
              >
                OPEN ON INSTAGRAM ↗
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
