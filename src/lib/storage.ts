import { INITIAL_TITLES } from "@/data/titles";
import { Title, WatchEntry } from "@/types/moviesta";

const TITLES_KEY = "moviesta_titles_v1";
const FAVORITES_KEY = "moviesta_favorites_v1";
const WATCH_HISTORY_KEY = "moviesta_watch_history_v1";
const ADMIN_AUTH_KEY = "moviesta_admin_demo_auth_v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadOrInitTitles(): Title[] {
  if (!isBrowser()) return INITIAL_TITLES;

  try {
    const raw = window.localStorage.getItem(TITLES_KEY);
    if (!raw) {
      window.localStorage.setItem(TITLES_KEY, JSON.stringify(INITIAL_TITLES));
      return INITIAL_TITLES;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(TITLES_KEY, JSON.stringify(INITIAL_TITLES));
      return INITIAL_TITLES;
    }
    return parsed as Title[];
  } catch {
    return INITIAL_TITLES;
  }
}

export function saveTitles(titles: Title[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(TITLES_KEY, JSON.stringify(titles));
  } catch {
    // Ignore quota or storage errors in demo mode
  }
}

export function resetTitlesToDefault(): Title[] {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(TITLES_KEY, JSON.stringify(INITIAL_TITLES));
    } catch {
      // Ignore storage errors
    }
  }
  return INITIAL_TITLES;
}

export function loadFavorites(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed.filter((id) => typeof id === "string") as string[]) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

function isWatchEntry(value: unknown): value is WatchEntry {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Partial<WatchEntry>;
  return typeof entry.id === "string" && typeof entry.progress === "number";
}

export function loadWatchHistory(): WatchEntry[] {
  if (!isBrowser()) return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(WATCH_HISTORY_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isWatchEntry) : [];
  } catch {
    return [];
  }
}

export function saveWatchHistory(entries: WatchEntry[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

export function loadAdminAuth(): boolean {
  if (!isBrowser()) return false;
  try {
    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveAdminAuth(loggedIn: boolean): void {
  if (!isBrowser()) return;
  try {
    if (loggedIn) {
      window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
    } else {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function slugifyTitle(text: string): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return base || `title-${Date.now()}`;
}
