import Image from "next/image";
import { withBasePath } from "@/lib/basePath";

/** Thumbnail card that opens the video on YouTube in a new tab. */
export function VideoLinkCard({ id, title }: { id: string; title: string }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="relative aspect-video overflow-hidden border border-cream/5 bg-ink-2 transition-colors duration-500 group-hover:border-ochre/25">
        <Image
          src={withBasePath(`/images/videos/${id}.jpg`)}
          alt={title}
          fill
          className="object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          sizes="(max-width: 768px) 80vw, 25vw"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-black/40 backdrop-blur-sm transition-colors duration-300 group-hover:border-ochre">
            <div className="ml-1 border-y-[7px] border-l-[11px] border-y-transparent border-l-cream transition-colors duration-300 group-hover:border-l-ochre" />
          </div>
        </div>
      </div>
      <p
        dir="auto"
        className="mt-3 text-left font-display font-light leading-snug text-cream-2 transition-colors duration-300 group-hover:text-ochre"
      >
        {title}
      </p>
    </a>
  );
}
