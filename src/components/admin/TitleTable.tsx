"use client";

import Link from "next/link";
import { Sparkles, Star, X } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { formatRating, releaseYear, typeLabel } from "@/lib/format";
import { CatalogTitle } from "@/types/moviesta";

interface TitleTableProps {
  titles: CatalogTitle[];
  onToggleFeatured: (id: string) => void;
  onRequestRemove: (item: CatalogTitle) => void;
}

export function TitleTable({ titles, onToggleFeatured, onRequestRemove }: TitleTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/15">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-white/70">
          <tr>
            <th scope="col" className="px-4 py-3.5">Judul</th>
            <th scope="col" className="hidden px-4 py-3.5 md:table-cell">Genre</th>
            <th scope="col" className="hidden px-4 py-3.5 sm:table-cell">Rating</th>
            <th scope="col" className="px-4 py-3.5">Unggulan</th>
            <th scope="col" className="py-3.5 pr-2 text-right sm:px-4">
              <span className="sr-only">Aksi</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {titles.map((item) => (
            <tr key={item.id} className="transition hover:bg-white/5">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <SafeImage
                    path={item.posterPath}
                    kind="poster"
                    sizes="2.75rem"
                    alt=""
                    className="aspect-[2/3] w-11 shrink-0 rounded"
                  />
                  <div className="min-w-0">
                    <Link href={`/title/${item.id}`} className="font-bold hover:underline">
                      {item.title}
                    </Link>
                    <p className="mt-0.5 text-white/60">
                      {[typeLabel(item.type), releaseYear(item)].filter(Boolean).join(" • ")}
                    </p>
                  </div>
                </div>
              </td>
              <td className="hidden px-4 py-3 text-white/80 md:table-cell">
                {item.genres.slice(0, 3).join(", ")}
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {formatRating(item.rating)}
                </span>
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onToggleFeatured(item.id)}
                  aria-pressed={item.featured}
                  aria-label={`Unggulan: ${item.title}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    item.featured
                      ? "bg-primary hover:bg-primary-hover"
                      : "bg-panel text-white/70 hover:bg-panel-hover hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.featured ? "Unggulan" : "Biasa"}</span>
                </button>
              </td>
              <td className="py-3 pr-2 text-right sm:px-4">
                <button
                  type="button"
                  onClick={() => onRequestRemove(item)}
                  aria-label={`Keluarkan ${item.title} dari katalog`}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-white/80 transition hover:bg-badge hover:text-white"
                >
                  <X className="h-4 w-4" />
                  <span className="hidden sm:inline">Keluarkan</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
