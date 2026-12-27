"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { DEFAULT_CURATION } from "@/data/curation";
import {
  clearCuration,
  loadAdminAuth,
  loadCuration,
  loadFavorites,
  loadRecentSearches,
  loadWatchHistory,
  saveAdminAuth,
  saveCuration,
  saveFavorites,
  saveRecentSearches,
  saveWatchHistory,
} from "@/lib/storage";
import { CatalogTitle, CurationItem, Title, WatchEntry } from "@/types/moviesta";

const MAX_WATCH_HISTORY = 12;
const MAX_RECENT_SEARCHES = 5;
const FETCH_BATCH_SIZE = 50;

interface PersistedState {
  curation: CurationItem[];
  favorites: string[];
  watchHistory: WatchEntry[];
  recentSearches: string[];
  isAdminLoggedIn: boolean;
}

interface StoreSnapshot extends PersistedState {
  /** Titles loaded in the browser; null means TMDB does not have them. */
  fetchedTitles: Record<string, Title | null>;
  fetchFailed: boolean;
  saveFailed: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  curation: DEFAULT_CURATION,
  favorites: [],
  watchHistory: [],
  recentSearches: [],
  isAdminLoggedIn: false,
  fetchedTitles: {},
  fetchFailed: false,
  saveFailed: false,
};

let clientSnapshot: StoreSnapshot | null = null;
const listeners = new Set<() => void>();

function loadPersisted(): PersistedState {
  return {
    curation: loadCuration(),
    favorites: loadFavorites(),
    watchHistory: loadWatchHistory(),
    recentSearches: loadRecentSearches(),
    isAdminLoggedIn: loadAdminAuth(),
  };
}

function getClientSnapshot(): StoreSnapshot {
  clientSnapshot ??= { ...SERVER_SNAPSHOT, ...loadPersisted() };
  return clientSnapshot;
}

function setSnapshot(patch: Partial<StoreSnapshot>) {
  clientSnapshot = { ...getClientSnapshot(), ...patch };
  listeners.forEach((listener) => listener());
}

/** Another tab changed the data: take its version instead of overwriting it later. */
function handleStorageEvent() {
  setSnapshot(loadPersisted());
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("storage", handleStorageEvent);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorageEvent);
  };
}

function setCuration(curation: CurationItem[]) {
  setSnapshot({ curation, saveFailed: !saveCuration(curation) });
}

const actions = {
  toggleFavorite(id: string) {
    const { favorites } = getClientSnapshot();
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    setSnapshot({ favorites: next, saveFailed: !saveFavorites(next) });
  },
  /** Most recent first; a finished title (100) or one barely started (0) is dropped. */
  recordWatchProgress(entry: WatchEntry) {
    const others = getClientSnapshot().watchHistory.filter((item) => item.id !== entry.id);
    const isPartial = entry.progress > 0 && entry.progress < 100;
    const next = (isPartial ? [entry, ...others] : others).slice(0, MAX_WATCH_HISTORY);
    setSnapshot({ watchHistory: next, saveFailed: !saveWatchHistory(next) });
  },
  removeFromWatchHistory(id: string) {
    const next = getClientSnapshot().watchHistory.filter((item) => item.id !== id);
    setSnapshot({ watchHistory: next, saveFailed: !saveWatchHistory(next) });
  },
  addRecentSearch(query: string) {
    const value = query.trim();
    if (!value) return;
    const others = getClientSnapshot().recentSearches.filter(
      (item) => item.toLowerCase() !== value.toLowerCase()
    );
    const next = [value, ...others].slice(0, MAX_RECENT_SEARCHES);
    setSnapshot({ recentSearches: next, saveFailed: !saveRecentSearches(next) });
  },
  clearRecentSearches() {
    setSnapshot({ recentSearches: [], saveFailed: !saveRecentSearches([]) });
  },
  addToCatalog(id: string) {
    const { curation } = getClientSnapshot();
    if (curation.some((item) => item.id === id)) return;
    setCuration([{ id, featured: false }, ...curation]);
  },
  removeFromCatalog(id: string) {
    setCuration(getClientSnapshot().curation.filter((item) => item.id !== id));
  },
  toggleFeatured(id: string) {
    setCuration(
      getClientSnapshot().curation.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      )
    );
  },
  resetCatalog() {
    setSnapshot({ curation: DEFAULT_CURATION, saveFailed: !clearCuration() });
  },
  loginAdminDemo() {
    setSnapshot({ isAdminLoggedIn: true, saveFailed: !saveAdminAuth(true) });
  },
  logoutAdminDemo() {
    setSnapshot({ isAdminLoggedIn: false, saveFailed: !saveAdminAuth(false) });
  },
};

async function fetchMissingTitles(ids: string[], signal: AbortSignal) {
  try {
    for (let start = 0; start < ids.length; start += FETCH_BATCH_SIZE) {
      const batch = ids.slice(start, start + FETCH_BATCH_SIZE);
      const response = await fetch(`/api/titles?ids=${batch.join(",")}`, { signal });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data: { titles: Title[]; notFound: string[] } = await response.json();
      setSnapshot({
        fetchFailed: data.titles.length + data.notFound.length < batch.length,
        fetchedTitles: {
          ...getClientSnapshot().fetchedTitles,
          ...Object.fromEntries(data.titles.map((title) => [title.id, title])),
          ...Object.fromEntries(data.notFound.map((id) => [id, null])),
        },
      });
    }
  } catch {
    if (!signal.aborted) setSnapshot({ fetchFailed: true });
  }
}

type MoviestaContextValue = Omit<StoreSnapshot, "fetchedTitles"> &
  typeof actions & {
    /** The curated catalog, in the order the admin added it. */
    titles: CatalogTitle[];
    isHydrated: boolean;
    /** Some catalog, favorite or history titles are still being loaded. */
    isLoadingTitles: boolean;
    isFavorite: (id: string) => boolean;
    getTitleById: (id: string) => Title | undefined;
  };

const MoviestaContext = createContext<MoviestaContextValue | undefined>(undefined);

const emptySubscribe = () => () => {};

export function MoviestaProvider({
  initialTitles,
  children,
}: {
  initialTitles: Title[];
  children: ReactNode;
}) {
  const snapshot = useSyncExternalStore(subscribe, getClientSnapshot, () => SERVER_SNAPSHOT);
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { curation, favorites, watchHistory, fetchedTitles, fetchFailed } = snapshot;

  const titlesById = useMemo(() => {
    const map = new Map<string, Title | null>(Object.entries(fetchedTitles));
    initialTitles.forEach((title) => map.set(title.id, title));
    return map;
  }, [fetchedTitles, initialTitles]);

  const missingIds = useMemo(() => {
    const needed = new Set([
      ...curation.map((item) => item.id),
      ...favorites,
      ...watchHistory.map((entry) => entry.id),
    ]);
    return [...needed].filter((id) => !titlesById.has(id)).join(",");
  }, [curation, favorites, watchHistory, titlesById]);

  useEffect(() => {
    if (!isHydrated || !missingIds) return;
    const controller = new AbortController();
    fetchMissingTitles(missingIds.split(","), controller.signal);
    return () => controller.abort();
  }, [isHydrated, missingIds]);

  const value = useMemo<MoviestaContextValue>(
    () => ({
      ...snapshot,
      ...actions,
      titles: curation.flatMap(({ id, featured }) => {
        const title = titlesById.get(id);
        return title ? [{ ...title, featured }] : [];
      }),
      isHydrated,
      isLoadingTitles: missingIds !== "" && !fetchFailed,
      isFavorite: (id) => favorites.includes(id),
      getTitleById: (id) => titlesById.get(id) ?? undefined,
    }),
    [snapshot, curation, favorites, titlesById, isHydrated, missingIds, fetchFailed]
  );

  return <MoviestaContext.Provider value={value}>{children}</MoviestaContext.Provider>;
}

export function useMoviesta(): MoviestaContextValue {
  const ctx = useContext(MoviestaContext);
  if (!ctx) {
    throw new Error("useMoviesta must be used inside MoviestaProvider");
  }
  return ctx;
}
