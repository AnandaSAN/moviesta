import { describe, expect, it } from "vitest";
import {
  countActiveFilters,
  matchesFilters,
  parseFilters,
  parseSort,
  sortTitles,
} from "@/lib/catalogFilters";
import { ids, makeTitle } from "./makeTitle";

const parse = (query: string) => parseFilters(new URLSearchParams(query));
const NO_FILTERS = parse("");

describe("parseFilters", () => {
  it("reads every filter from the URL", () => {
    expect(parse("type=series&genre=drama&genre=Aksi&decade=2020&rating=8")).toEqual({
      type: "series",
      genres: ["Aksi", "Drama"],
      decade: 2020,
      minRating: 8,
    });
  });

  it.each(["type=anime", "genre=Entah", "decade=2023", "decade=abc", "rating=5", "rating="])(
    "ignores the unknown value in %s",
    (query) => {
      expect(parse(query)).toEqual(NO_FILTERS);
    }
  );
});

describe("matchesFilters", () => {
  const title = makeTitle({
    id: "a",
    genres: ["Aksi", "Drama"],
    releaseDate: "2019-12-31",
    rating: 7.96,
  });
  const matches = (query: string) => matchesFilters(title, parse(query));

  it("requires all chosen genres", () => {
    expect(matches("genre=Aksi&genre=Drama")).toBe(true);
    expect(matches("genre=Aksi&genre=Horor")).toBe(false);
  });

  it("compares the decade of the release date", () => {
    expect(matches("decade=2010")).toBe(true);
    expect(matches("decade=2020")).toBe(false);
  });

  it("uses the rounded rating shown on the card", () => {
    expect(matches("rating=8")).toBe(true);
    expect(matchesFilters({ ...title, rating: 7.94 }, parse("rating=8"))).toBe(false);
  });

  it("leaves titles without a release date out of every decade", () => {
    const undated = makeTitle({ id: "b", releaseDate: "" });
    expect(matchesFilters(undated, NO_FILTERS)).toBe(true);
    expect(matchesFilters(undated, parse("decade=2020"))).toBe(false);
  });
});

describe("countActiveFilters", () => {
  it("counts each genre but not the type", () => {
    expect(countActiveFilters(parse("type=movie&genre=Aksi&genre=Drama&rating=7"))).toBe(3);
  });
});

describe("sorting", () => {
  const titles = [
    makeTitle({ id: "b", rating: 9, popularity: 1, releaseDate: "2001-01-01" }),
    makeTitle({ id: "c", rating: 7, popularity: 3, releaseDate: "2026-01-01" }),
    makeTitle({ id: "a", rating: 8, popularity: 2, releaseDate: "" }),
  ];

  it.each([
    ["popular", ["c", "a", "b"]],
    ["newest", ["c", "b", "a"]],
    ["rating", ["b", "a", "c"]],
    ["title", ["a", "b", "c"]],
    ["relevance", ["b", "c", "a"]],
  ] as const)("orders by %s", (sort, expected) => {
    expect(ids(sortTitles(titles, sort))).toEqual(expected);
  });

  it("falls back to relevance while searching and to popularity otherwise", () => {
    const params = new URLSearchParams("sort=ngawur");
    expect(parseSort(params, "batman")).toBe("relevance");
    expect(parseSort(params, "")).toBe("popular");
    expect(parseSort(new URLSearchParams("sort=relevance"), "")).toBe("popular");
  });
});
