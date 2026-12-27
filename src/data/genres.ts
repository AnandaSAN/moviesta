/**
 * TMDB uses different genre lists for movies and series, and its Indonesian names are uneven,
 * so both lists are mapped onto one set of labels.
 */
export const GENRE_LABELS: Record<number, string[]> = {
  28: ["Aksi"],
  12: ["Petualangan"],
  16: ["Animasi"],
  35: ["Komedi"],
  80: ["Kriminal"],
  99: ["Dokumenter"],
  18: ["Drama"],
  10751: ["Keluarga"],
  14: ["Fantasi"],
  36: ["Sejarah"],
  27: ["Horor"],
  10402: ["Musik"],
  9648: ["Misteri"],
  10749: ["Romantis"],
  878: ["Fiksi Ilmiah"],
  53: ["Thriller"],
  10752: ["Perang"],
  37: ["Western"],
  // Series only
  10759: ["Aksi", "Petualangan"],
  10762: ["Anak-anak"],
  10763: ["Berita"],
  10764: ["Reality Show"],
  10765: ["Fiksi Ilmiah", "Fantasi"],
  10767: ["Talk Show"],
  10768: ["Perang"],
};

export const ALL_GENRES = [...new Set(Object.values(GENRE_LABELS).flat())].sort((a, b) =>
  a.localeCompare(b)
);

/** English words visitors also type for a genre. */
export const GENRE_ALIASES: Record<string, string> = {
  Aksi: "action",
  Petualangan: "adventure",
  Animasi: "animation anime kartun",
  Komedi: "comedy",
  Kriminal: "crime",
  Dokumenter: "documentary",
  Keluarga: "family",
  Fantasi: "fantasy",
  Sejarah: "history",
  Horor: "horror",
  Musik: "music",
  Misteri: "mystery",
  Romantis: "romance",
  "Fiksi Ilmiah": "sci-fi scifi science fiction",
  Perang: "war",
  "Anak-anak": "kids",
  Berita: "news",
};

/** Genres linked from the footer and the search panel. */
export const MAIN_GENRES = [
  "Aksi",
  "Petualangan",
  "Animasi",
  "Drama",
  "Komedi",
  "Kriminal",
  "Fantasi",
  "Fiksi Ilmiah",
  "Horor",
  "Misteri",
  "Romantis",
  "Thriller",
];
