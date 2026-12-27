import { GENRE_ALIASES } from "@/data/genres";
import { Title } from "@/types/moviesta";

const TYPE_WORDS = {
  movie: ["film", "movie"],
  series: ["series", "serial", "tv"],
};

export interface TitleMatch<T extends Title = Title> {
  item: T;
  /** Set when the title was found through one of its actors. */
  matchedCast?: string;
}

/** Splits text into lowercase words without accents, so "Don't" becomes "dont". */
function toWords(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\p{M}'’]/gu, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

const startsAnyWord = (words: string[], token: string) =>
  words.some((word) => word.startsWith(token));

function matchTitle(item: Title, tokens: string[]): { score: number; matchedCast?: string } | null {
  const titleWords = toWords(item.title);
  const compactTitle = titleWords.join("");
  const compactQuery = tokens.join("");

  const missed = tokens.filter(
    (token) =>
      !startsAnyWord(titleWords, token) &&
      !(token.length >= 3 && titleWords.some((word) => word.includes(token))) &&
      // "spiderman" should find "Spider-Man"
      !(token.length >= 5 && compactTitle.includes(token))
  );

  if (missed.length === 0) {
    if (compactTitle === compactQuery) return { score: 5 };
    if (compactTitle.startsWith(compactQuery)) return { score: 4 };
    return { score: tokens.every((token) => startsAnyWord(titleWords, token)) ? 3 : 2 };
  }

  // A single letter would match nearly every actor and genre
  if (missed.some((token) => token.length < 2)) return null;

  const matchedCast = item.cast.find((name) => {
    const nameWords = toWords(name);
    return missed.every((token) => startsAnyWord(nameWords, token));
  });
  if (matchedCast) return { score: 1, matchedCast };

  const otherWords = [
    ...item.cast.flatMap(toWords),
    ...item.genres.flatMap((genre) => toWords(`${genre} ${GENRE_ALIASES[genre] ?? ""}`)),
    ...TYPE_WORDS[item.type],
    item.releaseDate.slice(0, 4),
  ];
  return missed.every((token) => startsAnyWord(otherWords, token)) ? { score: 0 } : null;
}

/**
 * Finds titles whose title, cast, genres, type and year together cover every word of the query.
 * Best match first; an empty query returns every title in its original order.
 */
export function searchCatalog<T extends Title>(titles: T[], query: string): TitleMatch<T>[] {
  const tokens = toWords(query);
  if (tokens.length === 0) return query.trim() ? [] : titles.map((item) => ({ item }));

  return titles
    .flatMap((item) => {
      const match = matchTitle(item, tokens);
      return match ? [{ item, ...match }] : [];
    })
    .sort((a, b) => b.score - a.score || b.item.popularity - a.item.popularity)
    .map(({ item, matchedCast }) => ({ item, matchedCast }));
}
