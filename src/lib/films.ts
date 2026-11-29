import { withBasePath } from "@/lib/basePath";

export type Film = {
  slug: string;
  title: string;
  year: string;
  roles: string[];
  trailerId: string;
  poster: string | null;
  /** Intrinsic poster dimensions — used by next/image for correct aspect ratio */
  posterWidth: number;
  posterHeight: number;
  stills: string[];
  description: string;
};

export const films: Film[] = [
  {
    slug: "yamma",
    title: "Yamma",
    year: "2025",
    roles: ["Director", "Cinematographer", "Editor"],
    trailerId: "27VRadrXaJ4",
    poster: withBasePath("/films/yamma/poster.jpg"),
    posterWidth: 1600,
    posterHeight: 2371,
    stills: Array.from({ length: 7 }, (_, i) => withBasePath(`/films/yamma/still-${i + 1}.jpg`)),
    description: "Migrant mothers in Lebanon, told without abstraction. Lived inside the Kafala system, racialized labor, and legal precarity — and the children growing up in its margin.",
  },
  {
    slug: "seeds-of-dignity",
    title: "Seeds of Dignity",
    year: "2025",
    roles: ["Cinematographer", "Director", "Co-Editor"],
    trailerId: "9L2yNoCdkwM",
    poster: withBasePath("/films/seeds-of-dignity/poster.jpg"),
    posterWidth: 1600,
    posterHeight: 2123,
    stills: Array.from({ length: 10 }, (_, i) => withBasePath(`/films/seeds-of-dignity/still-${i + 1}.jpg`)),
    description: "Farmers and seed keepers hold what war and industrial agriculture try to erase. A film on food sovereignty, climate, and the politics of what we grow.",
  },
  {
    slug: "608-beirut-time",
    title: "6:08, Beirut Time",
    year: "2021",
    roles: ["Cinematographer", "Editor"],
    trailerId: "UfWBHHY1gQY",
    poster: null,
    posterWidth: 1280,
    posterHeight: 720,
    stills: [],
    description: "A BBC Persian short documentary by correspondent Nafiseh Kohnavard. A year after the Beirut port explosion, people whose lives it upended demand justice.",
  },
  {
    slug: "alkhansa",
    title: "Alkhansa",
    year: "2022",
    roles: ["Cinematographer"],
    trailerId: "BySavSOpWak",
    poster: null,
    posterWidth: 1280,
    posterHeight: 720,
    stills: [],
    description: "A live dance and music performance by the Beirut-based artist Khansa, filmed as a short piece. Body, voice, and movement as testimony — for queer presence, where language fails.",
  },
];

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}

export function ytThumb(id: string) {
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}
