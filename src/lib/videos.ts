import { withBasePath } from "@/lib/basePath";

// Videos hosted on this site: YouTube ID → file name in public/videos/.
// To add one, save {name}.mp4 and {name}.jpg (the poster) there and add a line.
// It then plays on its film page and in the videos grids.
const hosted: Record<string, string> = {
  "27VRadrXaJ4": "yamma",
  "9L2yNoCdkwM": "seeds-of-dignity",
};

export function localVideo(youtubeId: string) {
  const name = hosted[youtubeId];
  if (!name) return null;
  return {
    src: withBasePath(`/videos/${name}.mp4`),
    poster: withBasePath(`/videos/${name}.jpg`),
  };
}
