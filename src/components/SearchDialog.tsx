"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, History, Search, Star, X } from "lucide-react";
import { FormEvent, KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { ModalDialog } from "@/components/ModalDialog";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { MAIN_GENRES } from "@/data/genres";
import { formatRating, releaseYear, typeLabel } from "@/lib/format";
import { searchCatalog, TitleMatch } from "@/lib/search";

const MAX_RESULTS = 6;
const POPULAR_COUNT = 4;

const SECTION_TITLE_CLASS = "text-sm font-bold text-white/70";
const CHIP_CLASS =
  "inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm transition hover:bg-panel-hover";

/** Quick search over the whole catalog. Render it only while open. */
export function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { titles, recentSearches, addRecentSearch, clearRecentSearches } = useMoviesta();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const trimmedQuery = query.trim();

  // The panel lives in the header, so it would otherwise stay open over the previous page
  useEffect(() => {
    window.addEventListener("popstate", onClose);
    return () => window.removeEventListener("popstate", onClose);
  }, [onClose]);

  const matches = useMemo(
    () => (trimmedQuery ? searchCatalog(titles, trimmedQuery) : []),
    [titles, trimmedQuery]
  );
  const popular = useMemo<TitleMatch[]>(
    () =>
      [...titles]
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, POPULAR_COUNT)
        .map((item) => ({ item })),
    [titles]
  );
  const genres = useMemo(
    () => MAIN_GENRES.filter((genre) => titles.some((item) => item.genres.includes(genre))),
    [titles]
  );

  const hasMatches = matches.length > 0;
  const shown = hasMatches ? matches.slice(0, MAX_RESULTS) : popular;
  const optionId = (index: number) => `${listId}-${index}`;

  const changeQuery = (value: string) => {
    setQuery(value);
    setActiveIndex(-1);
  };

  const handleOpenTitle = () => {
    if (hasMatches) addRecentSearch(trimmedQuery);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const active = shown[activeIndex];
    if (active) {
      handleOpenTitle();
      router.push(`/title/${active.item.id}`);
    } else if (trimmedQuery) {
      addRecentSearch(trimmedQuery);
      onClose();
      router.push(`/catalog?q=${encodeURIComponent(trimmedQuery)}`);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (shown.length === 0 || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault();
    // -1 is the input itself, so the arrows pass through it when they wrap around
    const positions = shown.length + 1;
    const step = e.key === "ArrowDown" ? 1 : -1;
    const next = ((activeIndex + 1 + step + positions) % positions) - 1;
    setActiveIndex(next);
    document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
  };

  return (
    <ModalDialog
      label="Pencarian"
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none sm:mx-auto sm:mt-[10vh] sm:h-fit sm:max-w-2xl sm:rounded-2xl sm:border sm:border-white/15"
    >
      <div className="flex h-full flex-col sm:max-h-[75vh]">
        <form
          role="search"
          onSubmit={handleSubmit}
          className="flex shrink-0 items-center gap-3 border-b border-white/15 px-5 transition-colors has-[input:focus]:border-white/60"
        >
          <Search className="h-5 w-5 shrink-0 text-white/70" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Cari judul, pemeran, atau genre"
            aria-expanded={shown.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Cari judul, pemeran, atau genre..."
            className="min-w-0 flex-1 bg-transparent py-5 text-lg !outline-none placeholder:text-white/60"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                changeQuery("");
                inputRef.current?.focus();
              }}
              className="rounded-full px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="-mr-2 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain p-5">
          {!trimmedQuery && recentSearches.length > 0 && (
            <section>
              <div className="flex items-center justify-between">
                <h2 className={SECTION_TITLE_CLASS}>Pencarian terakhir</h2>
                <button
                  type="button"
                  onClick={() => {
                    clearRecentSearches();
                    inputRef.current?.focus();
                  }}
                  className="text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline"
                >
                  Hapus riwayat
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {recentSearches.map((recent) => (
                  <button
                    key={recent}
                    type="button"
                    onClick={() => {
                      changeQuery(recent);
                      inputRef.current?.focus();
                    }}
                    className={CHIP_CLASS}
                  >
                    <History className="h-4 w-4 shrink-0 text-white/70" />
                    <span className="max-w-48 truncate">{recent}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {!trimmedQuery && genres.length > 0 && (
            <section>
              <h2 className={SECTION_TITLE_CLASS}>Jelajahi genre</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <Link
                    key={genre}
                    href={`/catalog?genre=${encodeURIComponent(genre)}`}
                    onClick={onClose}
                    className={CHIP_CLASS}
                  >
                    {genre}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section>
            <p role="status" className={trimmedQuery && !hasMatches ? "mb-6" : "sr-only"}>
              {trimmedQuery &&
                (hasMatches
                  ? `${matches.length} judul ditemukan`
                  : `Tidak ada yang cocok dengan "${trimmedQuery}". Coba kata kunci lain.`)}
            </p>
            {shown.length > 0 && (
              <h2 className={SECTION_TITLE_CLASS}>{hasMatches ? "Hasil teratas" : "Sedang populer"}</h2>
            )}
            <div id={listId} role="listbox" aria-label="Judul" className="-mx-2 mt-2">
              {shown.map(({ item, matchedCast }, index) => (
                <Link
                  key={item.id}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === activeIndex}
                  tabIndex={-1}
                  href={`/title/${item.id}`}
                  onClick={handleOpenTitle}
                  onPointerMove={() => setActiveIndex(index)}
                  className={`flex items-center gap-4 rounded-lg p-2 ${
                    index === activeIndex ? "bg-panel" : ""
                  }`}
                >
                  <SafeImage
                    path={item.posterPath}
                    kind="poster"
                    sizes="3rem"
                    alt=""
                    className="aspect-[2/3] w-12 shrink-0 rounded"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{item.title}</span>
                    <span className="mt-0.5 block truncate text-sm text-white/70">
                      {[typeLabel(item.type), releaseYear(item), item.genres.slice(0, 2).join(", ")]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                    {matchedCast && (
                      <span className="mt-0.5 block truncate text-sm text-white/70">
                        Pemeran: <span className="text-white">{matchedCast}</span>
                      </span>
                    )}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-white/70">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {formatRating(item.rating)}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {hasMatches && (
          <Link
            href={`/catalog?q=${encodeURIComponent(trimmedQuery)}`}
            onClick={handleOpenTitle}
            className="flex shrink-0 items-center justify-between border-t border-white/15 px-5 py-4 text-sm font-bold transition hover:bg-panel"
          >
            Lihat semua {matches.length} hasil di katalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </ModalDialog>
  );
}
