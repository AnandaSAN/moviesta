import Link from "next/link";
import { Compass } from "lucide-react";

interface GenreListProps {
  genres: string[];
  titleCounts?: Record<string, number>;
}

export function GenreList({ genres, titleCounts }: GenreListProps) {
  return (
    <section aria-labelledby="genre-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 id="genre-heading" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Jelajahi Berdasarkan Genre
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Pilih genre favorit untuk menemukan tontonan yang sesuai suasana hati Anda.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {genres.map((genre) => {
          const count = titleCounts?.[genre];
          return (
            <Link
              key={genre}
              href={`/catalog?genre=${encodeURIComponent(genre)}`}
              className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#121722] px-4 py-3.5 transition hover:border-rose-500/60 hover:bg-[#19202e]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Compass className="h-4 w-4 shrink-0 text-rose-400 transition group-hover:rotate-12" />
                <span className="truncate text-sm font-medium text-slate-100 group-hover:text-white">
                  {genre}
                </span>
              </div>
              {typeof count === "number" && (
                <span className="ml-2 rounded-md bg-white/5 px-1.5 py-0.5 text-[11px] font-medium text-slate-400 group-hover:text-rose-300">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
