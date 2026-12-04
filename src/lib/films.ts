import { withBasePath } from "@/lib/basePath";

export type Film = {
  slug: string;
  title: string;
  year: string;
  roles: string[];
  /** YouTube ID. Left out while a film has no trailer. */
  trailerId?: string;
  poster: string | null;
  /** Intrinsic poster dimensions — used by next/image for correct aspect ratio */
  posterWidth: number;
  posterHeight: number;
  stills: string[];
  description: string;
  arabicTitle?: string;
  subtitle?: string;
  /** e.g. "In production" — shown as a badge */
  status?: string;
  /** Production credit line */
  production?: string;
  /** Paragraphs for the film page, used instead of the short description */
  longDescription?: string[];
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
    // Placeholder made from the YouTube thumbnail
    poster: withBasePath("/films/wizadonikad/poster.jpg"),
    posterWidth: 960,
    posterHeight: 1440,
    stills: [],
    description: "Part of the Outriders team on #VisaToNowhere, a cross-border documentary collaboration following Syrian and Iraqi refugees travelling to Europe via Belarus, reported across seven countries. The Lebanon chapter was reported by Lola García-Ajofrín, Ali AlSheikh and Ahmad Alqusair. The project won the German-Polish Journalist Award (Multimedia, 2022). Experience it as both a film and an interactive multimedia story.",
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
    slug: "alkhansa",
    title: "Alkhansa",
    year: "2022",
    roles: ["Cinematographer"],
    trailerId: "BySavSOpWak",
    poster: withBasePath("/films/alkhansa/poster.jpg"),
    posterWidth: 1587,
    posterHeight: 2246,
    stills: Array.from({ length: 12 }, (_, i) => withBasePath(`/films/alkhansa/still-${i + 1}.jpg`)),
    description: "A live dance and music performance by the Beirut-based artist Khansa, filmed as a short piece. Body, voice, and movement as testimony — for queer presence, where language fails.",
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
    slug: "yamma",
    title: "Yamma",
    status: "In production",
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
    slug: "thairat",
    title: "Projekt Tha'irat",
    subtitle: "A community kitchen in Lebanon",
    // Year to be confirmed
    year: "",
    roles: ["Director", "Cinematographer", "Editor"],
    trailerId: "h0uLrWp4erQ",
    poster: withBasePath("/films/thairat/poster.jpg"),
    posterWidth: 1060,
    posterHeight: 1500,
    stills: [],
    description: "A documentary about a community kitchen in Lebanon, published by Cuisine sans frontières.",
  },
  {
    slug: "palmyra-hotel",
    title: "Palmyra Hotel",
    // Year, roles, synopsis and credits to be supplied
    year: "",
    roles: ["Role to come"],
    trailerId: "KBko6B3km6c",
    poster: withBasePath("/films/palmyra-hotel/poster.jpg"),
    posterWidth: 1587,
    posterHeight: 2244,
    stills: Array.from({ length: 20 }, (_, i) => withBasePath(`/films/palmyra-hotel/still-${i + 1}.jpg`)),
    description: "SYNOPSIS TO COME",
  },
  {
    slug: "three-quarters",
    title: "Three Quarters",
    arabicTitle: "ثلاثة أرباع",
    subtitle: "The Nassim Maalouf Legacy",
    status: "In production",
    year: "2023",
    roles: ["Director"],
    production: "A Jazz Kabeez production, co-produced with WASL Productions",
    poster: withBasePath("/films/three-quarters/poster.jpg"),
    posterWidth: 655,
    posterHeight: 899,
    stills: Array.from({ length: 7 }, (_, i) => withBasePath(`/films/three-quarters/still-${i + 1}.jpg`)),
    description: "A feature documentary on Nassim Maalouf — the Lebanese trumpet player and inventor of the Arabic quartertone trumpet. From the mountains of Mount Lebanon to European stages and back, the film traces a life spent inventing an instrument that could speak Arabic maqams in a Western voice.",
    longDescription: [
      "The film begins in Nassim Maalouf's home region of Mount Lebanon, where Tarab, Zajal and Islamic and Christian singing shaped his ear. His own voice, old photographs and animation recall a hard rural childhood in which music became a refuge.",
      "War drives him from Lebanon to France. On stages and in classrooms he grows as a trumpeter and teacher, while exile sharpens his tie to the music he left behind.",
      "Between Western scales and Arabic maqams, he sets out to build a trumpet that can play quartertones. The film follows the instrument's making and tests it with a technician in studios, theatres, churches and mountain landscapes.",
      "Its final chapters turn to his influence: musicians who carry the sound forward, performances in the Arab world, and Maalouf's own reflections on a musical legacy.",
    ],
  },
];

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}
