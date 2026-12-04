import { basePath } from "@/lib/basePath";
import manifest from "@/lib/image-manifest.json";

// [width, height, available WebP widths], written by scripts/optimize-images.mjs
const sizesOf = manifest as unknown as Record<string, [number, number, number[]]>;

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Fill the parent (which must be positioned), like next/image `fill` */
  fill?: boolean;
  /** The CSS size the picture is shown at, so the browser can pick a file. Defaults to full width. */
  sizes?: string;
  /** Above the fold: load at once and first */
  priority?: boolean;
  width?: number;
  height?: number;
  /** Accepted for compatibility with next/image and ignored */
  unoptimized?: boolean;
};

/**
 * <img> with WebP at several widths (srcset), lazy loading and real width/height.
 * Local pictures come from public/{images,films,instagram}; anything else (e.g. YouTube thumbnails) is passed through.
 */
export default function Img({ src, alt, className, fill, sizes = "100vw", priority, width, height }: Props) {
  const key = basePath && src.startsWith(basePath) ? src.slice(basePath.length) : src;
  const entry = sizesOf[key];

  let url = src;
  let srcSet: string | undefined;
  let w = width;
  let h = height;
  if (entry) {
    const [ow, oh, widths] = entry;
    const stem = key.slice(0, key.lastIndexOf("."));
    const file = (n: number) => `${basePath}/_opt${stem}-${n}.webp`;
    srcSet = widths.map((n) => `${file(n)} ${n}w`).join(", ");
    // Fallback for browsers that ignore srcset: the biggest file up to 960 px
    url = file(widths.filter((n) => n <= 960).pop() ?? widths[0]);
    w = w ?? ow;
    h = h ?? oh;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : undefined}
    />
  );
}
