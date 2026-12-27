import { CatalogTitle } from "@/types/moviesta";

const ROW_SIZE = 10;

/** Splits titles into the hero slides and poster rows of the home, film and series pages. */
export function buildRows(titles: CatalogTitle[]) {
  const byPopularity = [...titles].sort((a, b) => b.popularity - a.popularity);
  const marked = titles.filter((item) => item.featured);

  return {
    featured: marked.length > 0 ? marked : byPopularity.slice(0, 3),
    /** The admin's own picks: featured titles, then the latest additions to the catalog. */
    curated: [...marked, ...titles.filter((item) => !item.featured)].slice(0, ROW_SIZE),
    topRated: [...titles].sort((a, b) => b.rating - a.rating).slice(0, ROW_SIZE),
    trending: byPopularity.slice(0, ROW_SIZE),
    newest: [...titles]
      .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
      .slice(0, ROW_SIZE),
  };
}

export function topTenIds(titles: CatalogTitle[]): Set<string> {
  return new Set(
    [...titles]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 10)
      .map((item) => item.id)
  );
}
