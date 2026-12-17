"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useMemo } from "react";
import { MovieCard } from "@/components/MovieCard";
import { useMoviesta } from "@/context/MoviestaContext";

export default function FavoritesPage() {
  const { titles, favorites, isHydrated } = useMoviesta();

  const favoriteTitles = useMemo(
    () => titles.filter((item) => favorites.includes(item.id)),
    [titles, favorites]
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Daftar Favorit Saya
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Koleksi film dan series pilihan Anda yang tersimpan di browser ini.
          </p>
        </div>

        {isHydrated && favoriteTitles.length > 0 && (
          <p className="text-xs font-medium text-slate-400">
            Total <span className="text-white">{favoriteTitles.length}</span> judul tersimpan
          </p>
        )}
      </div>

      {!isHydrated ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[2/3] animate-pulse rounded-xl bg-[#121722]"
            />
          ))}
        </div>
      ) : favoriteTitles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-[#121722]/70 px-6 py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-semibold text-white">
            Belum ada judul favorit
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Klik ikon hati pada kartu film atau series untuk menyimpannya ke daftar
            tontonan Anda nanti.
          </p>
          <Link
            href="/catalog"
            className="mt-6 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
          >
            Jelajahi Katalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {favoriteTitles.map((item) => (
            <MovieCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
