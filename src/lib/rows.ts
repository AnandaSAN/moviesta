import { CatalogTitle } from "@/types/moviesta";

const MAX_ROW_SIZE = 10;
/** Shorter rows look empty on desktop, so a small catalog gets fewer rows instead. */
const MIN_ROW_SIZE = 5;

const byPopularity = (titles: CatalogTitle[]) =>
  [...titles].sort((a, b) => b.popularity - a.popularity);
const byRating = (titles: CatalogTitle[]) => [...titles].sort((a, b) => b.rating - a.rating);
const byNewest = (titles: CatalogTitle[]) =>
  [...titles].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
/** Featured titles, then the latest additions to the catalog. */
const byCuration = (titles: CatalogTitle[]) =>
  [...titles].sort((a, b) => Number(b.featured) - Number(a.featured));

/** Fills the rows in the given order; a title goes to the first row that takes it. */
function fillRows(total: number, candidates: CatalogTitle[][]): CatalogTitle[][] {
  const rowCount = Math.min(candidates.length, Math.max(1, Math.floor(total / MIN_ROW_SIZE)));
  const rowSize = Math.min(MAX_ROW_SIZE, Math.ceil(total / rowCount));
  const used = new Set<string>();

  return candidates.map((titles, index) => {
    if (index >= rowCount) return [];
    const row = titles.filter((item) => !used.has(item.id)).slice(0, rowSize);
    row.forEach((item) => used.add(item.id));
    return row;
  });
}

/** Hero slides: the featured titles, or the most popular ones when nothing is featured. */
export function heroTitles(titles: CatalogTitle[]): CatalogTitle[] {
  const featured = titles.filter((item) => item.featured);
  return featured.length > 0 ? featured : byPopularity(titles).slice(0, 3);
}

// "Newest" picks first in both: its label is a fact that a missing title would make wrong

export function buildHomeRows(titles: CatalogTitle[]) {
  const [newest, topRated, popularMovies] = fillRows(titles.length, [
    byNewest(titles),
    byRating(titles),
    byPopularity(titles.filter((item) => item.type === "movie")),
  ]);
  return { newest, topRated, popularMovies };
}

export function buildBrowseRows(titles: CatalogTitle[]) {
  const [newest, topRated, popular, curated] = fillRows(titles.length, [
    byNewest(titles),
    byRating(titles),
    byPopularity(titles),
    byCuration(titles),
  ]);
  return { newest, topRated, popular, curated };
}
