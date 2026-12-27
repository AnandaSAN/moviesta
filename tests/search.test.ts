import { describe, expect, it } from "vitest";
import { searchCatalog } from "@/lib/search";
import { makeTitle } from "./makeTitle";

const spiderMan = makeTitle({
  id: "spider-man",
  title: "Spider-Man: Brand New Day",
  cast: ["Tom Holland"],
  genres: ["Aksi"],
  releaseDate: "2026-07-29",
});
const dontLookUp = makeTitle({ id: "dont-look-up", title: "Don't Look Up", genres: ["Komedi"] });
const breakingBad = makeTitle({
  id: "breaking-bad",
  title: "Breaking Bad",
  type: "series",
  cast: ["Bryan Cranston"],
  genres: ["Drama"],
});
const amelie = makeTitle({ id: "amelie", title: "Amélie", genres: ["Romantis"] });
const catalog = [spiderMan, dontLookUp, breakingBad, amelie];

const search = (query: string, titles = catalog) =>
  searchCatalog(titles, query).map(({ item }) => item.id);

describe("searchCatalog", () => {
  it.each([
    ["spiderman", "spider-man"],
    ["SPIDER man", "spider-man"],
    ["dont look", "dont-look-up"],
    ["don’t look", "dont-look-up"],
    ["amelie", "amelie"],
  ])("finds the title typed as %s", (query, expected) => {
    expect(search(query)).toEqual([expected]);
  });

  it("finds a title by actor and reports who matched", () => {
    expect(searchCatalog(catalog, "cranston")).toEqual([
      { item: breakingBad, matchedCast: "Bryan Cranston" },
    ]);
  });

  it("combines genre, type and year, and knows English genre names", () => {
    expect(search("action 2026")).toEqual(["spider-man"]);
    expect(search("series drama")).toEqual(["breaking-bad"]);
  });

  it("requires every word to match", () => {
    expect(search("spiderman cranston")).toEqual([]);
  });

  it("puts the closest title first, then the more popular one", () => {
    const titles = [
      makeTitle({ id: "inside", title: "The Batman", popularity: 90 }),
      makeTitle({ id: "prefix", title: "Batman Begins", popularity: 10 }),
      makeTitle({ id: "popular-prefix", title: "Batman Returns", popularity: 20 }),
      makeTitle({ id: "exact", title: "Batman", popularity: 1 }),
    ];
    expect(search("batman", titles)).toEqual(["exact", "popular-prefix", "prefix", "inside"]);
  });

  it("returns everything for an empty query and nothing for punctuation only", () => {
    expect(search("  ")).toEqual(catalog.map((item) => item.id));
    expect(search("?!")).toEqual([]);
  });
});
