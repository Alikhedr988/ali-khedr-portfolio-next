import { withBasePath } from "@/lib/basePath";

// Videos hosted on this site: YouTube ID → path under public/, without extension.
// To add one, save {path}.mp4 and {path}.jpg (the poster) there and add a line.
// It then plays on its film page and in the videos grids.
// Everything else opens on YouTube in a new tab; no YouTube player is embedded.
const hosted: Record<string, string> = {
  "27VRadrXaJ4": "/videos/yamma",
  "9L2yNoCdkwM": "/videos/seeds-of-dignity",
  "h0uLrWp4erQ": "/videos/thairat",
  "BySavSOpWak": "/films/alkhansa/film",
};

export function youtubeUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}

export function localVideo(youtubeId: string) {
  const name = hosted[youtubeId];
  if (!name) return null;
  return {
    src: withBasePath(`${name}.mp4`),
    poster: withBasePath(`${name}.jpg`),
  };
}
