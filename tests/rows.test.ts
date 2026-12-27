import { describe, expect, it } from "vitest";
import { buildBrowseRows, buildHomeRows, heroTitles } from "@/lib/rows";
import { CatalogTitle } from "@/types/moviesta";
import { ids, makeTitle } from "./makeTitle";

/** Title 0 is the newest, best rated and most popular, so every row wants the same ones. */
const makeCatalog = (count: number, values: Partial<CatalogTitle> = {}) =>
  Array.from({ length: count }, (_, index) =>
    makeTitle({
      id: `title-${index}`,
      releaseDate: `${2026 - index}-01-01`,
      rating: 10 - index / 10,
      popularity: 100 - index,
      ...values,
    })
  );

const filledRows = (rows: Record<string, CatalogTitle[]>) =>
  Object.values(rows).filter((row) => row.length > 0);

describe("poster rows", () => {
  it.each([1, 4, 5, 12, 24, 36, 80])("never repeats a title in a catalog of %i", (count) => {
    for (const rows of [buildHomeRows(makeCatalog(count)), buildBrowseRows(makeCatalog(count))]) {
      const shown = ids(Object.values(rows).flat());
      expect(new Set(shown).size).toBe(shown.length);
    }
  });

  it.each([
    [4, [4]],
    [12, [6, 6]],
    [24, [6, 6, 6, 6]],
    [80, [10, 10, 10, 10]],
  ])("splits %i titles into rows that are not too short", (count, sizes) => {
    expect(filledRows(buildBrowseRows(makeCatalog(count))).map((row) => row.length)).toEqual(sizes);
  });

  it("gives the newest titles to the newest row", () => {
    expect(ids(buildBrowseRows(makeCatalog(24)).newest)).toEqual(ids(makeCatalog(6)));
  });

  it("keeps series out of the popular movies on the home page", () => {
    const { popularMovies } = buildHomeRows(makeCatalog(30, { type: "series" }));
    expect(popularMovies).toEqual([]);
  });

  it("handles an empty catalog", () => {
    expect(filledRows(buildHomeRows([]))).toEqual([]);
    expect(filledRows(buildBrowseRows([]))).toEqual([]);
  });
});

describe("heroTitles", () => {
  it("shows the featured titles", () => {
    const catalog = [...makeCatalog(5), makeTitle({ id: "chosen", featured: true })];
    expect(ids(heroTitles(catalog))).toEqual(["chosen"]);
  });

  it("falls back to the three most popular titles", () => {
    expect(ids(heroTitles(makeCatalog(5).reverse()))).toEqual(["title-0", "title-1", "title-2"]);
  });
});
