import { CatalogTitle } from "@/types/moviesta";

/** A catalog title with plain defaults; pass only what the test is about. */
export function makeTitle(values: Partial<CatalogTitle> & { id: string }): CatalogTitle {
  return {
    title: values.id,
    type: "movie",
    synopsis: "",
    posterPath: null,
    backdropPath: null,
    genres: [],
    cast: [],
    releaseDate: "2020-01-01",
    rating: 5,
    popularity: 1,
    hasNewEpisode: false,
    featured: false,
    ...values,
  };
}

export const ids = (titles: { id: string }[]) => titles.map((title) => title.id);
