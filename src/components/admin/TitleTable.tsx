"use client";

import Link from "next/link";
import { Pencil, Sparkles, Star, Trash2 } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { Title } from "@/types/moviesta";

interface TitleTableProps {
  titles: Title[];
  onToggleFeatured: (id: string) => void;
  onRequestDelete: (item: Title) => void;
}

export function TitleTable({
  titles,
  onToggleFeatured,
  onRequestDelete,
}: TitleTableProps) {
  if (titles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-[#121722] p-12 text-center">
        <p className="text-sm font-medium text-slate-300">
          Tidak ada judul yang sesuai dengan pencarian.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#121722]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800/80 bg-[#161c2a] text-xs font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-4 py-3.5">Judul</th>
              <th className="px-4 py-3.5">Tipe</th>
              <th className="px-4 py-3.5 hidden md:table-cell">Genre</th>
              <th className="px-4 py-3.5">Tahun</th>
              <th className="px-4 py-3.5">Rating</th>
              <th className="px-4 py-3.5">Unggulan</th>
              <th className="px-4 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {titles.map((item) => (
              <tr
                key={item.id}
                className="transition hover:bg-white/[0.02]"
              >
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-700/70">
                      <SafeImage
                        src={item.posterUrl}
                        alt={item.title}
                        fallbackLabel={item.title}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/title/${item.id}`}
                        className="block truncate font-semibold text-white hover:text-rose-400"
                      >
                        {item.title}
                      </Link>
                      <span className="text-xs text-slate-400">
                        {item.duration || "—"}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="inline-flex rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium uppercase text-slate-200 border border-white/10">
                    {item.type === "series" ? "Series" : "Film"}
                  </span>
                </td>
                <td className="px-4 py-3.5 hidden md:table-cell">
                  <div className="flex flex-wrap gap-1 max-w-[200px]">
                    {item.genres.slice(0, 2).map((g) => (
                      <span
                        key={g}
                        className="rounded bg-[#19202e] px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {g}
                      </span>
                    ))}
                    {item.genres.length > 2 && (
                      <span className="text-[11px] text-slate-500">
                        +{item.genres.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-300">{item.releaseYear}</td>
                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.rating.toFixed(1)}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleFeatured(item.id)}
                    aria-pressed={item.featured}
                    aria-label={
                      item.featured
                        ? `Hapus ${item.title} dari unggulan`
                        : `Jadikan ${item.title} unggulan`
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                      item.featured
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                        : "border-slate-700 bg-[#19202e] text-slate-400 hover:text-white"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{item.featured ? "Unggulan" : "Biasa"}</span>
                  </button>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <Link
                      href={`/admin/titles/${item.id}/edit`}
                      aria-label={`Edit ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#19202e] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-rose-500/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Edit</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => onRequestDelete(item)}
                      aria-label={`Hapus ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#19202e] px-2.5 py-1.5 text-xs font-medium text-rose-400 transition hover:border-rose-500 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Hapus</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
