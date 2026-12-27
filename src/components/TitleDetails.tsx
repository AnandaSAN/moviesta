"use client";

import Link from "next/link";
import { Check, Play, Plus, Star } from "lucide-react";
import { useMemo } from "react";
import { EpisodeList } from "@/components/EpisodeList";
import { MovieCard } from "@/components/MovieCard";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { formatRating, releaseYear, typeLabel } from "@/lib/format";
import { Episode, TitleDetail } from "@/types/moviesta";

const RECOMMENDATION_COUNT = 5;

interface TitleDetailsProps {
  detail: TitleDetail;
  firstEpisodes: Episode[] | null;
}

export function TitleDetails({ detail, firstEpisodes }: TitleDetailsProps) {
  const { title: item, seasons } = detail;
  const { titles, isFavorite, toggleFavorite, isHydrated } = useMoviesta();
  const favorited = isHydrated && isFavorite(item.id);

  // Most shared genres first, then the more popular title
  const recommendations = useMemo(() => {
    const sharedGenres = (genres: string[]) =>
      genres.filter((genre) => item.genres.includes(genre)).length;
    return titles
      .filter((other) => other.id !== item.id && sharedGenres(other.genres) > 0)
      .sort(
        (a, b) =>
          sharedGenres(b.genres) - sharedGenres(a.genres) || b.popularity - a.popularity
      )
      .slice(0, RECOMMENDATION_COUNT);
  }, [titles, item]);

  const facts = [typeLabel(item.type), releaseYear(item), item.duration].filter(Boolean);

  return (
    <div className="pb-20">
      <section className="relative">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[420px] lg:h-[600px]">
          <SafeImage
            path={item.backdropPath}
            kind="backdrop"
            sizes="100vw"
            alt=""
            priority
            className="h-full w-full"
          />
          <div className="absolute inset-x-0 -bottom-1 top-0 bg-gradient-to-t from-canvas from-[2%] via-canvas/60 to-canvas/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-canvas/70 to-transparent" />
          {/* Blends the image into the solid header */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-canvas to-transparent" />
        </div>

        <div className="public-container relative flex items-end gap-10 pt-40 lg:gap-14 lg:pt-36">
          <SafeImage
            path={item.posterPath}
            kind="poster"
            sizes="18rem"
            alt={`Poster ${item.title}`}
            fallbackLabel={item.title}
            className="hidden aspect-[2/3] w-56 shrink-0 rounded-lg shadow-2xl shadow-black/60 md:block lg:w-72"
          />

          <div className="min-w-0 max-w-3xl">
            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">{item.title}</h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/90 sm:text-base">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1 font-bold">
                <Star className="h-4 w-4 fill-current" />
                {formatRating(item.rating)}/10
              </span>
              {item.certification && (
                <span className="rounded-full border border-white/50 px-3 py-1">
                  {item.certification}
                </span>
              )}
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {item.trailerKey && (
                <Link
                  href={`/watch/${item.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Tonton Trailer
                </Link>
              )}
              <button
                type="button"
                onClick={() => toggleFavorite(item.id)}
                aria-pressed={favorited}
                className="inline-flex items-center gap-2 rounded-full bg-panel px-6 py-2.5 font-bold transition hover:bg-panel-hover"
              >
                {favorited ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                Daftar Saya
              </button>
            </div>

            <p className="mt-6 leading-relaxed lg:text-lg">{item.synopsis}</p>

            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm sm:text-base">
              {item.cast.length > 0 && (
                <>
                  <dt className="text-white/60">Pemeran</dt>
                  <dd>{item.cast.join(", ")}</dd>
                </>
              )}
              {item.genres.length > 0 && (
                <>
                  <dt className="text-white/60">Genre</dt>
                  <dd className="flex flex-wrap gap-x-4 gap-y-1">
                    {item.genres.map((genre) => (
                      <Link
                        key={genre}
                        href={`/catalog?genre=${encodeURIComponent(genre)}`}
                        className="underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
                      >
                        {genre}
                      </Link>
                    ))}
                  </dd>
                </>
              )}
            </dl>
          </div>
        </div>
      </section>

      <div className="public-container mt-14 space-y-14 lg:mt-20 lg:space-y-20">
        {seasons.length > 0 && (
          <EpisodeList titleId={item.id} seasons={seasons} firstEpisodes={firstEpisodes} />
        )}

        {recommendations.length > 0 && (
          <section>
            <h2 className="text-xl font-bold sm:text-2xl lg:text-[2rem]">Rekomendasi Serupa</h2>
            <div className="poster-grid mt-5 lg:mt-8">
              {recommendations.map((rec) => (
                <MovieCard key={rec.id} item={rec} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
