import { DEFAULT_CURATION } from "@/data/curation";
import { CurationItem, WatchEntry } from "@/types/moviesta";

const CURATION_KEY = "moviesta_curation_v1";
const FAVORITES_KEY = "moviesta_favorites_v2";
const WATCH_HISTORY_KEY = "moviesta_watch_history_v2";
const RECENT_SEARCHES_KEY = "moviesta_recent_searches_v1";
const ADMIN_AUTH_KEY = "moviesta_admin_demo_auth_v1";

function readList<T>(key: string, isValid: (value: unknown) => value is T): T[] | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValid) : null;
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses to store the value (quota, private mode). */
function write(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function remove(key: string): boolean {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

const isString = (value: unknown): value is string => typeof value === "string";

function isCurationItem(value: unknown): value is CurationItem {
  const item = value as Partial<CurationItem> | null;
  return typeof item?.id === "string" && typeof item.featured === "boolean";
}

function isWatchEntry(value: unknown): value is WatchEntry {
  const entry = value as Partial<WatchEntry> | null;
  return typeof entry?.id === "string" && typeof entry.progress === "number";
}

/** An empty saved list is a real choice by the admin and is kept. */
export const loadCuration = () => readList(CURATION_KEY, isCurationItem) ?? DEFAULT_CURATION;
export const saveCuration = (items: CurationItem[]) => write(CURATION_KEY, items);
export const clearCuration = () => remove(CURATION_KEY);

export const loadFavorites = () => readList(FAVORITES_KEY, isString) ?? [];
export const saveFavorites = (ids: string[]) => write(FAVORITES_KEY, ids);

export const loadWatchHistory = () => readList(WATCH_HISTORY_KEY, isWatchEntry) ?? [];
export const saveWatchHistory = (entries: WatchEntry[]) => write(WATCH_HISTORY_KEY, entries);

export const loadRecentSearches = () => readList(RECENT_SEARCHES_KEY, isString) ?? [];
export const saveRecentSearches = (queries: string[]) => write(RECENT_SEARCHES_KEY, queries);

export function loadAdminAuth(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

export const saveAdminAuth = (loggedIn: boolean) =>
  loggedIn ? write(ADMIN_AUTH_KEY, true) : remove(ADMIN_AUTH_KEY);
