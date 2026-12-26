"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { INITIAL_TITLES } from "@/data/titles";
import {
  loadAdminAuth,
  loadFavorites,
  loadOrInitTitles,
  loadWatchHistory,
  resetTitlesToDefault,
  saveAdminAuth,
  saveFavorites,
  saveTitles,
  saveWatchHistory,
  slugifyTitle,
} from "@/lib/storage";
import { Title, TitleFormValues, WatchEntry } from "@/types/moviesta";

const MAX_WATCH_HISTORY = 12;

interface StoreSnapshot {
  titles: Title[];
  favorites: string[];
  watchHistory: WatchEntry[];
  isAdminLoggedIn: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  titles: INITIAL_TITLES,
  favorites: [],
  watchHistory: [],
  isAdminLoggedIn: false,
};

let clientSnapshot: StoreSnapshot | null = null;
const listeners = new Set<() => void>();

function getClientSnapshot(): StoreSnapshot {
  if (!clientSnapshot) {
    clientSnapshot = {
      titles: loadOrInitTitles(),
      favorites: loadFavorites(),
      watchHistory: loadWatchHistory(),
      isAdminLoggedIn: loadAdminAuth(),
    };
  }
  return clientSnapshot;
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

function updateClientSnapshot(updater: (prev: StoreSnapshot) => StoreSnapshot) {
  const prev = getClientSnapshot();
  clientSnapshot = updater(prev);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const emptySubscribe = () => () => {};

interface MoviestaContextValue {
  titles: Title[];
  favorites: string[];
  watchHistory: WatchEntry[];
  isHydrated: boolean;
  isAdminLoggedIn: boolean;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  recordWatchProgress: (entry: WatchEntry) => void;
  getTitleById: (id: string) => Title | undefined;
  addTitle: (values: TitleFormValues) => Title;
  updateTitle: (id: string, values: TitleFormValues) => Title | null;
  deleteTitle: (id: string) => void;
  toggleFeatured: (id: string) => void;
  resetCatalog: () => void;
  loginAdminDemo: () => void;
  logoutAdminDemo: () => void;
}

const MoviestaContext = createContext<MoviestaContextValue | undefined>(undefined);

export function MoviestaProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { titles, favorites, watchHistory, isAdminLoggedIn } = snapshot;

  const toggleFavorite = useCallback((id: string) => {
    updateClientSnapshot((prev) => {
      const nextFavs = prev.favorites.includes(id)
        ? prev.favorites.filter((item) => item !== id)
        : [...prev.favorites, id];
      saveFavorites(nextFavs);
      return { ...prev, favorites: nextFavs };
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  // Most recent first; a finished or restarted title (progress 0 or 100) is dropped.
  const recordWatchProgress = useCallback((entry: WatchEntry) => {
    updateClientSnapshot((prev) => {
      const others = prev.watchHistory.filter((item) => item.id !== entry.id);
      const isPartial = entry.progress > 0 && entry.progress < 100;
      const next = (isPartial ? [entry, ...others] : others).slice(0, MAX_WATCH_HISTORY);
      saveWatchHistory(next);
      return { ...prev, watchHistory: next };
    });
  }, []);

  const getTitleById = useCallback(
    (id: string) => titles.find((item) => item.id === id),
    [titles]
  );

  const addTitle = useCallback((values: TitleFormValues): Title => {
    const baseSlug = slugifyTitle(values.title);
    let created: Title = {
      ...values,
      id: baseSlug,
      createdAt: new Date().toISOString(),
    };

    updateClientSnapshot((prev) => {
      const exists = prev.titles.some((t) => t.id === baseSlug);
      if (exists) {
        created = {
          ...created,
          id: `${baseSlug}-${Date.now().toString().slice(-4)}`,
        };
      }
      const nextTitles = [created, ...prev.titles];
      saveTitles(nextTitles);
      return { ...prev, titles: nextTitles };
    });

    return created;
  }, []);

  const updateTitle = useCallback((id: string, values: TitleFormValues): Title | null => {
    let updatedItem: Title | null = null;
    updateClientSnapshot((prev) => {
      const nextTitles = prev.titles.map((item) => {
        if (item.id !== id) return item;
        updatedItem = {
          ...item,
          ...values,
          id: item.id,
        };
        return updatedItem;
      });
      saveTitles(nextTitles);
      return { ...prev, titles: nextTitles };
    });
    return updatedItem;
  }, []);

  const deleteTitle = useCallback((id: string) => {
    updateClientSnapshot((prev) => {
      const nextTitles = prev.titles.filter((item) => item.id !== id);
      saveTitles(nextTitles);
      const nextFavs = prev.favorites.includes(id)
        ? prev.favorites.filter((item) => item !== id)
        : prev.favorites;
      if (nextFavs !== prev.favorites) {
        saveFavorites(nextFavs);
      }
      return { ...prev, titles: nextTitles, favorites: nextFavs };
    });
  }, []);

  const toggleFeatured = useCallback((id: string) => {
    updateClientSnapshot((prev) => {
      const nextTitles = prev.titles.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      );
      saveTitles(nextTitles);
      return { ...prev, titles: nextTitles };
    });
  }, []);

  const resetCatalog = useCallback(() => {
    const reset = resetTitlesToDefault();
    updateClientSnapshot((prev) => ({ ...prev, titles: reset }));
  }, []);

  const loginAdminDemo = useCallback(() => {
    saveAdminAuth(true);
    updateClientSnapshot((prev) => ({ ...prev, isAdminLoggedIn: true }));
  }, []);

  const logoutAdminDemo = useCallback(() => {
    saveAdminAuth(false);
    updateClientSnapshot((prev) => ({ ...prev, isAdminLoggedIn: false }));
  }, []);

  const value = useMemo<MoviestaContextValue>(
    () => ({
      titles,
      favorites,
      watchHistory,
      isHydrated,
      isAdminLoggedIn,
      toggleFavorite,
      isFavorite,
      recordWatchProgress,
      getTitleById,
      addTitle,
      updateTitle,
      deleteTitle,
      toggleFeatured,
      resetCatalog,
      loginAdminDemo,
      logoutAdminDemo,
    }),
    [
      titles,
      favorites,
      watchHistory,
      isHydrated,
      isAdminLoggedIn,
      toggleFavorite,
      isFavorite,
      recordWatchProgress,
      getTitleById,
      addTitle,
      updateTitle,
      deleteTitle,
      toggleFeatured,
      resetCatalog,
      loginAdminDemo,
      logoutAdminDemo,
    ]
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
