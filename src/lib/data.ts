import { withBasePath } from "@/lib/basePath";

// ─── Bio ──────────────────────────────────────────────────────────────────────

export const bio = {
  name: "Ali Khedr",
  displayName: "Ali AlSheikh",
  fullName: "Ali AlSheikh Kheder",
  title: "Independent Syrian journalist, photographer, videographer & musician",
  location: "Beirut, Lebanon",
  bio: "Independent Syrian journalist, photographer, videographer, and musician based in Beirut. Worked with numerous international organizations and media outlets. Co-founder of Syrian Eyes & Jazz Kabeez. 10+ years involved in humanitarian and social movements.",
  email: "alishkhedr@gmail.com",
  phone: "+961 76 955 915",
} as const;

// ─── Social links ─────────────────────────────────────────────────────────────

export const instagramHandle = "ali_alsheikh_k";

export const socials = [
  {
    label: "Email",
    display: "alishkhedr@gmail.com",
    href: "mailto:alishkhedr@gmail.com",
  },
  {
    label: "Instagram",
    display: `@${instagramHandle}`,
    href: `https://www.instagram.com/${instagramHandle}/`,
  },
  {
    label: "Facebook",
    display: "facebook.com/askorn",
    href: "https://www.facebook.com/askorn",
  },
  {
    label: "LinkedIn",
    display: "Ali AlSheikh Khedr",
    href: "https://www.linkedin.com/in/ali-alsheikh-khedr-a1b8a680/",
  },
] as const;

// ─── Videos ───────────────────────────────────────────────────────────────────

export const showreelId = "oUT55Mi2pZY";

// Titles are the YouTube titles. Thumbnails live in public/images/videos/<id>.jpg
export const videoSections = [
  {
    category: "Direction + Cinematography + Edit",
    videos: [
      { id: "det-aAnTtUY", title: "Overcoming Education Obstacles - Mosaik's Guidance Programme" },
      { id: "KMVHPCgt4Uk", title: "Guidance Programme for Refugees - Muhammad's Story" },
      { id: "0En6yXHBJek", title: "Mosaik Guidance Programme Impact" },
      { id: "J26wXZ5rNNQ", title: "About Mosaik Education" },
      { id: "bq69kRuiUAY", title: "Presentación del Instituto Cervantes de Beirut" },
      { id: "7WBljptPKJE", title: "Conciertos Día mundial de la Música 2023" },
      { id: "qaeEo8ktTos", title: "Exposición \"Caminante\" en el Instituto Cervantes de Beirut" },
      { id: "Dv1Vlksw8J4", title: "XI Festival de Cine Iberoamericano de Beirut - Instituto Cervantes - 2022" },
    ],
  },
  {
    category: "Cinematography",
    videos: [
      { id: "S1HTow6A8Ec", title: "As If Nothing Happened | Meet the cast" },
      { id: "OtZ1N--oXIY", title: "Women and Land Campaign in Lebanon | Testimonials Video" },
      { id: "xqPrflPH2K0", title: "Teaser \"Mujeres Mediterráneas. El Líbano\"" },
    ],
  },
  {
    category: "DW Deutsche Welle",
    videos: [
      { id: "h7_T5NWjfdw", title: "Lebanon's military offers flights to tourists to raise cash | DW News" },
      { id: "KjGA3SG_qpY", title: "Lebanon's hospitals are at a breaking point as they face the pandemic and fuel shortages | DW News" },
    ],
  },
  {
    category: "Videographer — Live TV",
    videos: [
      { id: "ff0QEAFYYqI", title: "Crónicas desde Beirut - Africa de Robert, corresponsal TV" },
    ],
  },
  {
    category: "More work",
    videos: [
      { id: "S8tkry0C3x4", title: "Syrian eyes team 4th year of volunteering" },
      { id: "9TP7o073QPE", title: "RELIEF project - ICU" },
      { id: "BySavSOpWak", title: "Khansa Live Beirut" },
      { id: "_KNvVrFN_JI", title: "okno" },
      { id: "StSqx3hl7TU", title: "Sequence 05" },
    ],
  },
] as const;

// ─── Jazz Kabeez ──────────────────────────────────────────────────────────────

export const jazzKabeez = {
  arabicName: "جاز كبيز",
  intro:
    "HIJAZZ HARB — a fusion of Jazz and Sufi music that projects the burdens of war in brilliant pieces of music and solos.",
  story: [
    "HIJAZZ HARB brought together a group of versatile musicians, all carrying a message for peace through their music. The tracks fuse the improvisational language of Jazz with the spiritual cadence of Sufi tradition — projecting the burdens of war into brilliant solos and ensemble passages.",
    "The album was performed live and recorded in Beirut, Lebanon — a city that has held many of the contradictions the music speaks to.",
  ],
  details: [
    { label: "Project", value: "HIJAZZ HARB" },
    { label: "Genre", value: "Jazz × Sufi fusion" },
    { label: "Recorded", value: "Beirut, Lebanon · 8 November 2015" },
  ],
  albumUrl:
    "https://www.youtube.com/watch?v=upt3_VQ91Qw&list=PLq92M5mNdSTf2pKpKRWOEZllJS1c3INS9",
  // The last poster is landscape and spans two grid columns
  posters: [
    { name: "John Coltrane", image: withBasePath("/images/jazz-kabeez/john-coltrane.jpg"), width: 1080, height: 1080 },
    { name: "Miles Davis", image: withBasePath("/images/jazz-kabeez/miles-davis.jpg"), width: 1080, height: 1080 },
    { name: "Nina Simone", image: withBasePath("/images/jazz-kabeez/nina-simone.jpg"), width: 1080, height: 1080 },
    { name: "Ellis Marsalis", image: withBasePath("/images/jazz-kabeez/ellis-marsalis.jpg"), width: 1080, height: 1080 },
    { name: "Chick Corea", image: withBasePath("/images/jazz-kabeez/chick-corea.jpg"), width: 1100, height: 619 },
  ],
  // From youtube.com/@jazzkabeez5503, newest first, then two earlier picks
  videos: [
    { id: "-KKzzejVj5M", title: "Mansiya - منسية", uploadDate: "2026-11-20", thumbnail: withBasePath("/images/videos/-KKzzejVj5M.jpg") },
    { id: "pf9ZSVpOYiQ", title: "Joe Awwad & Tariq Amery  Sounds of Beirut", uploadDate: "2026-10-18", thumbnail: withBasePath("/images/videos/pf9ZSVpOYiQ.jpg") },
    { id: "-jeL43_KKi4", title: "I-WAH  - performing Lingus by Snarky puppy", uploadDate: "2026-10-17", thumbnail: withBasePath("/images/videos/-jeL43_KKi4.jpg") },
    { id: "NFKdOJJpZDI", title: "MJWZ teaser - Live performance in Beirut Hamra", uploadDate: "2023-09-18", thumbnail: withBasePath("/images/videos/NFKdOJJpZDI.jpg") },
    { id: "nw3i_e5r_CU", title: "Bedouin BURGER Beirut 2023", uploadDate: "2023-03-18", thumbnail: withBasePath("/images/videos/nw3i_e5r_CU.jpg") },
    { id: "CmBu4LPcWkU", title: "Hijaz Harb - حجاز حرب", uploadDate: "2023-03-18", thumbnail: withBasePath("/images/videos/CmBu4LPcWkU.jpg") },
    { id: "ygQxovfE-mc", title: "Hijaz Harb - Syria حجاز حرب - سوريا", uploadDate: "2023-03-16", thumbnail: withBasePath("/images/videos/ygQxovfE-mc.jpg") },
    { id: "RZfCTWI2jc4", title: "Yes or No - performed by Le BAM jazz band - 2018", uploadDate: "2021-10-06", thumbnail: withBasePath("/images/videos/RZfCTWI2jc4.jpg") },
    { id: "p0HamVKY0eU", title: "Maria Hassan - Laha Tayf /  ماريا حسن -  لاح طيف", uploadDate: "2021-05-13", thumbnail: withBasePath("/images/videos/p0HamVKY0eU.jpg") },
    { id: "UNmargYNVJs", title: "Teaser - لاح طيف -Lah Tayfon", uploadDate: "2021-03-25", thumbnail: withBasePath("/images/videos/UNmargYNVJs.jpg") },
    { id: "MV3KTns7CXM", title: "INTRO   Teaser", uploadDate: "2021-01-25", thumbnail: withBasePath("/images/videos/MV3KTns7CXM.jpg") },
    { id: "bjLMMzRjxY0", title: "Primetime Jazz Trio feat. Chloé Cassandre - Couleur Café", uploadDate: "2021-01-17", thumbnail: withBasePath("/images/videos/bjLMMzRjxY0.jpg") },
    { id: "nw7kUW3lgdw", title: "Nature Boy - Serene Ghandour", uploadDate: "2020-09-02", thumbnail: withBasePath("/images/videos/nw7kUW3lgdw.jpg") },
    { id: "kbSTswR6IkE", title: "I can't give you anything but love - Christopher Ibrahim", uploadDate: "2020-09-02", thumbnail: withBasePath("/images/videos/kbSTswR6IkE.jpg") },
    { id: "kDHkMvAN2IM", title: "JazzKabeez - جاز كبيس Teaser", uploadDate: "2020-03-09", thumbnail: withBasePath("/images/videos/kDHkMvAN2IM.jpg") },
    { id: "4yh5cZsZMTw", title: "My music is the spiritual expression of what i am - John Coltrane", uploadDate: "2021-11-21", thumbnail: withBasePath("/images/videos/4yh5cZsZMTw.jpg") },
    { id: "MBBvqeCfydY", title: "IWAH / Experimental Draft", uploadDate: "2023-02-01", thumbnail: withBasePath("/images/videos/MBBvqeCfydY.jpg") },
  ],
} as const;

// ─── Featured projects ────────────────────────────────────────────────────────

export const projects = [
  {
    id: "01",
    title: "Indivisible",
    category: "Documentary Photography",
    description:
      "16 Days of Activism against gender-based violence — photographers and writers shedding light on the experiences of marginalised groups.",
    image: withBasePath("/images/work/indivisible.jpg"),
    url: "https://www.1morecup.org/indivisiblestories",
    tags: ["Photography", "Advocacy", "Gender Rights"],
    year: "2022",
  },
  {
    id: "02",
    title: "Beirut Uprising",
    category: "Photojournalism",
    description:
      "On-the-ground photography from the October 2019 Lebanese uprising — a watershed moment captured in the streets of Beirut.",
    image: withBasePath("/images/work/beirut-uprising.jpg"),
    url: null,
    tags: ["Photography", "Documentary", "Beirut"],
    year: "2019",
  },
  {
    id: "03",
    title: "Open Society Foundations",
    category: "Documentary Photography",
    description:
      "Field documentation of OSF humanitarian initiatives in the Bekaa Valley, capturing community resilience and grassroots organising.",
    image: withBasePath("/images/work/osf.jpg"),
    url: null,
    tags: ["Photography", "Humanitarian", "OSF"],
    year: "2015",
  },
  {
    id: "04",
    title: "Seenaryo",
    category: "Film",
    description:
      "Arts and education documentary for Lebanon's leading youth theatre charity — transformation through creative practice in communities shaped by displacement.",
    image: withBasePath("/images/work/seenaryo.jpg"),
    url: null,
    tags: ["Film", "Education", "Arts"],
    year: "2020",
  },
  {
    id: "05",
    title: "Youth & Children's Theatre",
    category: "Film",
    description:
      "Syrian refugee youth theatre in the Bekaa Valley — documenting creative expression and resilience among displaced communities.",
    image: withBasePath("/images/work/youth-theatre.jpg"),
    url: null,
    tags: ["Film", "Community", "Refugees"],
    year: "2018",
  },
] as const;

// ─── Journalism ───────────────────────────────────────────────────────────────

export const journalismWorks = [
  {
    title: "Through Syrian Eyes: Daily Life for Refugees in Lebanon",
    publisher: "Amnesty International",
    url: "https://www.amnesty.org/en/latest/campaigns/2016/03/syrian-refugees-bekaa-valley-lebanon/",
    image: withBasePath("/images/press/amnesty.jpg"),
    year: "2016",
  },
  {
    title: "Syrian Refugees: Tension and Solidarity in Exile in Lebanon",
    publisher: "Al Jazeera English",
    url: "https://www.aljazeera.com/indepth/inpictures/syrian-refugees-tension-solidarity-exile-lebanon-180506093057204.html",
    image: withBasePath("/images/press/aljazeera.jpg"),
    year: "2018",
  },
  {
    title: "Dangerous Exit: Who Controls How Syrians in Lebanon Go Home",
    publisher: "Refugees Deeply",
    url: "https://www.newsdeeply.com/refugees/articles/2018/08/08/dangerous-exit-who-controls-how-syrians-in-lebanon-go-home",
    image: withBasePath("/images/press/refugees-deeply.jpg"),
    year: "2018",
  },
  {
    title: "Solidarity and Exile in Lebanon: Syrian Refugees and Their Hosts",
    publisher: "Saferworld",
    url: "https://www.saferworld.org.uk/en-stories-of-change/solidarity-and-exile-in-lebanon-syrian-refugees-and-their-hosts-1",
    image: withBasePath("/images/press/saferworld-1.png"),
    year: "2018",
  },
  {
    title: "Stories from Lebanon: Responses to Migration",
    publisher: "Saferworld",
    url: "https://www.saferworld.org.uk/en-stories-of-change/stories-from-lebanon-responses-to-migration",
    image: withBasePath("/images/press/saferworld-2.png"),
    year: "2018",
  },
] as const;

// ─── Skills ───────────────────────────────────────────────────────────────────

export const skills = [
  {
    domain: "Cinematography",
    items: ["Aerial / Drone", "Documentary Film", "Director of Photography", "Color Grading"],
  },
  {
    domain: "Photography",
    items: ["Photojournalism", "Portrait", "Documentary", "Arts & Culture"],
  },
  {
    domain: "Music",
    items: ["Jazz Composition", "Sufi Fusion", "Live Recording", "Performance"],
  },
  {
    domain: "Journalism",
    items: ["Feature Writing", "Photo Essays", "Field Reporting", "Al Jazeera · Amnesty · Saferworld"],
  },
] as const;
