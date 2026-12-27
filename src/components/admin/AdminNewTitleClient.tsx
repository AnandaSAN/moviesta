"use client";

import Link from "next/link";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PosterGridSkeleton } from "@/components/PosterGridSkeleton";
import { SafeImage } from "@/components/SafeImage";
import { SearchBar } from "@/components/SearchBar";
import { useMoviesta } from "@/context/MoviestaContext";
import { formatRating, releaseYear, typeLabel } from "@/lib/format";
import { SearchResult } from "@/types/moviesta";

const SEARCH_DEBOUNCE_MS = 350;

type SearchState =
  | { query: string; results: SearchResult[] }
  | { query: string; error: true };

export function AdminNewTitleClient() {
  const { curation, addToCatalog, removeFromCatalog } = useMoviesta();
  const [input, setInput] = useState("");
  const [state, setState] = useState<SearchState | null>(null);
  const [attempt, setAttempt] = useState(0);
  const query = input.trim();

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(
      async () => {
        try {
          const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
            signal: controller.signal,
          });
          if (!response.ok) throw new Error(`Status ${response.status}`);
          const data: { results: SearchResult[] } = await response.json();
          setState({ query, results: data.results });
        } catch {
          if (!controller.signal.aborted) setState({ query, error: true });
        }
      },
      query ? SEARCH_DEBOUNCE_MS : 0
    );
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, attempt]);

  const curatedIds = useMemo(() => new Set(curation.map((item) => item.id)), [curation]);
  const current = state?.query === query ? state : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          href="/admin/titles"
          className="mb-4 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Kelola Katalog
        </Link>
        <h1 className="text-2xl font-bold sm:text-3xl">Tambah Judul</h1>
        <p className="mt-1 text-white/70">
          Cari film atau series di TMDB, lalu tambahkan ke katalog. Datanya terisi otomatis.
        </p>
      </div>

      <div className="max-w-xl">
        <SearchBar
          id="tmdb-search"
          value={input}
          onChange={setInput}
          placeholder="Cari judul di TMDB..."
        />
      </div>

      <h2 className="text-lg font-bold">
        {query ? `Hasil untuk "${query}"` : "Trending minggu ini"}
      </h2>

      {!current ? (
        <div role="status">
          <span className="sr-only">Mencari</span>
          <PosterGridSkeleton count={10} />
        </div>
      ) : "error" in current ? (
        <p className="text-white/80">
          Pencarian gagal.{" "}
          <button
            type="button"
            onClick={() => {
              setState(null);
              setAttempt((prev) => prev + 1);
            }}
            className="font-bold text-white underline underline-offset-4"
          >
            Coba lagi
          </button>
        </p>
      ) : current.results.length === 0 ? (
        <p className="text-white/80">Tidak ada film atau series dengan judul itu.</p>
      ) : (
        <ul className="poster-grid">
          {current.results.map((item) => {
            const added = curatedIds.has(item.id);
            return (
              <li key={item.id} className="flex flex-col">
                <SafeImage
                  path={item.posterPath}
                  kind="poster"
                  sizes="(min-width: 64rem) 14vw, 45vw"
                  alt=""
                  className="aspect-[2/3] w-full rounded-lg"
                />
                <p className="mt-3 line-clamp-2 font-bold leading-snug">{item.title}</p>
                <p className="mb-3 mt-1 text-sm text-white/70">
                  {[typeLabel(item.type), releaseYear(item), formatRating(item.rating)]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
                <button
                  type="button"
                  onClick={() => (added ? removeFromCatalog(item.id) : addToCatalog(item.id))}
                  aria-pressed={added}
                  aria-label={`${item.title} di katalog`}
                  className={`mt-auto inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-bold transition ${
                    added ? "bg-panel hover:bg-panel-hover" : "bg-primary hover:bg-primary-hover"
                  }`}
                >
                  {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {added ? "Di katalog" : "Tambah"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
