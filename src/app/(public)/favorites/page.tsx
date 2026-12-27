"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useMemo } from "react";
import { EmptyState } from "@/components/EmptyState";
import { MovieCard } from "@/components/MovieCard";
import { PosterGridSkeleton } from "@/components/PosterGridSkeleton";
import { useMoviesta } from "@/context/MoviestaContext";

export default function FavoritesPage() {
  const { favorites, getTitleById, isHydrated, isLoadingTitles } = useMoviesta();

  const favoriteTitles = useMemo(
    () => favorites.flatMap((id) => getTitleById(id) ?? []).reverse(),
    [favorites, getTitleById]
  );

  return (
    <div className="public-container pb-20 pt-8 lg:pt-12">
      <h1 className="text-3xl font-bold lg:text-4xl">Daftar Saya</h1>

      <div className="mt-8">
        {!isHydrated || (isLoadingTitles && favoriteTitles.length === 0) ? (
          <PosterGridSkeleton count={5} />
        ) : favoriteTitles.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Daftar Anda masih kosong"
            description="Klik ikon hati pada film atau series untuk menyimpannya di sini."
          >
            <Link
              href="/catalog"
              className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
            >
              Jelajahi Katalog
            </Link>
          </EmptyState>
        ) : (
          <>
            <p className="mb-4 text-sm text-white/70">{favoriteTitles.length} judul tersimpan</p>
            <div className="poster-grid">
              {favoriteTitles.map((item) => (
                <MovieCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
