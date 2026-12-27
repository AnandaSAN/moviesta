import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_CURATION } from "@/data/curation";
import {
  clearCuration,
  loadAdminAuth,
  loadCuration,
  loadFavorites,
  loadWatchHistory,
  saveAdminAuth,
  saveCuration,
  saveFavorites,
} from "@/lib/storage";

const CURATION_KEY = "moviesta_curation_v1";
const FAVORITES_KEY = "moviesta_favorites_v2";
const WATCH_HISTORY_KEY = "moviesta_watch_history_v2";

let stored: Map<string, string>;

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => void stored.set(key, value),
      removeItem: (key: string) => void stored.delete(key),
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("curation", () => {
  it("starts with the default catalog and returns to it after a reset", () => {
    expect(loadCuration()).toEqual(DEFAULT_CURATION);
    saveCuration([{ id: "movie-1", featured: true }]);
    expect(loadCuration()).toEqual([{ id: "movie-1", featured: true }]);
    clearCuration();
    expect(loadCuration()).toEqual(DEFAULT_CURATION);
  });

  it("keeps a catalog that was emptied on purpose", () => {
    saveCuration([]);
    expect(loadCuration()).toEqual([]);
  });
});

describe("damaged data", () => {
  it.each(["{rusak", "null", '{"id":"movie-1"}', '"teks"'])("falls back when it is %s", (raw) => {
    stored.set(CURATION_KEY, raw);
    stored.set(FAVORITES_KEY, raw);
    expect(loadCuration()).toEqual(DEFAULT_CURATION);
    expect(loadFavorites()).toEqual([]);
  });

  it("drops only the invalid entries", () => {
    stored.set(FAVORITES_KEY, '["movie-1",null,5,"tv-2"]');
    stored.set(WATCH_HISTORY_KEY, '[{"id":"movie-1","progress":40},{"id":"tv-2"},null]');
    expect(loadFavorites()).toEqual(["movie-1", "tv-2"]);
    expect(loadWatchHistory()).toEqual([{ id: "movie-1", progress: 40 }]);
  });
});

describe("blocked storage", () => {
  it("reports a failed save and still loads defaults", () => {
    const refuse = () => {
      throw new Error("QuotaExceededError");
    };
    vi.stubGlobal("window", {
      localStorage: { getItem: refuse, setItem: refuse, removeItem: refuse },
    });
    expect(saveFavorites(["movie-1"])).toBe(false);
    expect(clearCuration()).toBe(false);
    expect(loadFavorites()).toEqual([]);
    expect(loadAdminAuth()).toBe(false);
  });
});

describe("demo admin session", () => {
  it("is remembered until logout", () => {
    saveAdminAuth(true);
    expect(loadAdminAuth()).toBe(true);
    saveAdminAuth(false);
    expect(loadAdminAuth()).toBe(false);
  });
});
