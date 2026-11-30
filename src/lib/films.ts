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
  /** Shown as a full-width card above the film grid */
  featured?: boolean;
  awards?: string[];
  externalLinks?: { label: string; url: string }[];
  /** For collaborative projects: who did what */
  credits?: { label: string; names: string }[];
};

export const films: Film[] = [
  {
    slug: "wizadonikad",
    title: "Wizadonikad",
    year: "2021",
    roles: ["Cinematographer"],
    trailerId: "ysGi3lxNgYs",
    poster: null,
    posterWidth: 1280,
    posterHeight: 720,
    stills: [],
    description: "Part of the Outriders team on #VisaToNowhere, a cross-border documentary collaboration following Syrian and Iraqi refugees travelling to Europe via Belarus, reported across seven countries. The Lebanon chapter was reported by Lola García-Ajofrín, Ali AlSheikh and Ahmad Alqusair. The project won the German-Polish Journalist Award (Multimedia, 2022). Experience it as both a film and an interactive multimedia story.",
    featured: true,
    awards: ["German-Polish Journalist Award"],
    externalLinks: [
      { label: "Watch the film", url: "https://www.youtube.com/watch?v=ysGi3lxNgYs" },
      { label: "Explore the multimedia experience", url: "https://outride.rs/en/visatonowhere/" },
    ],
    // As listed on the multimedia story
    credits: [
      { label: "Lebanon", names: "Lola García-Ajofrín, Ali AlSheikh and Ahmad Alqusair" },
      { label: "Turkey", names: "Julia Alekseeva" },
      { label: "Dubai", names: "Karolina Baca-Pogorzelska" },
      { label: "Minsk airport", names: "Karolina Baca-Pogorzelska" },
      { label: "Poland–Belarus border", names: "Jakub Górnicki, Tadeusz Michrowski, Karolina Baca-Pogorzelska and Marek Berezowski" },
      { label: "Lithuania", names: "Anna Górnicka and Marek Berezowski" },
      { label: "Germany", names: "Marta Bloch, Tadeusz Michrowski and Andrzej Budnik" },
      { label: "Content coordination", names: "Jakub Górnicki and Zuza Olejniczak" },
      { label: "Translations", names: "Grzegorz Kurek and Ali AlSheikh" },
      { label: "Illustration", names: "Lorena Barrios" },
      { label: "Multimedia report coordination", names: "Lola García-Ajofrín and Piotr Kliks" },
      { label: "Design and development", names: "Piotr Kliks" },
      { label: "Communication", names: "Stanisław Pawelek" },
    ],
  },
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
    // Placeholder made from the YouTube thumbnail
    poster: withBasePath("/films/608-beirut-time/poster.jpg"),
    posterWidth: 960,
    posterHeight: 1440,
    stills: [],
    description: "A BBC Persian short documentary by correspondent Nafiseh Kohnavard. A year after the Beirut port explosion, people whose lives it upended demand justice.",
  },
  {
    slug: "alkhansa",
    title: "Alkhansa",
    year: "2022",
    roles: ["Cinematographer"],
    trailerId: "BySavSOpWak",
    // Placeholder made from the YouTube thumbnail
    poster: withBasePath("/films/alkhansa/poster.jpg"),
    posterWidth: 960,
    posterHeight: 1440,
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
