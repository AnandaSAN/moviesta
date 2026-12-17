"use client";

import Link from "next/link";
import { Clapperboard, Film, ListVideo, PlusCircle, Sparkles, Tv } from "lucide-react";
import { useMemo } from "react";
import { StatCard } from "@/components/admin/StatCard";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";

export default function AdminDashboardPage() {
  const { titles } = useMoviesta();

  const stats = useMemo(() => {
    const total = titles.length;
    const movies = titles.filter((t) => t.type === "movie").length;
    const series = titles.filter((t) => t.type === "series").length;
    const featured = titles.filter((t) => t.featured).length;
    return { total, movies, series, featured };
  }, [titles]);

  const featuredList = useMemo(
    () => titles.filter((t) => t.featured),
    [titles]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Dashboard Admin
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Ringkasan katalog Moviesta yang aktif tersimpan di browser Anda.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/titles"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#121722] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-rose-500/50 hover:text-white"
          >
            <ListVideo className="h-4 w-4" />
            <span>Kelola Katalog</span>
          </Link>
          <Link
            href="/admin/titles/new"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-400"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Tambah Judul</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Judul"
          value={stats.total}
          description="Seluruh film & series di katalog"
          icon={Clapperboard}
        />
        <StatCard
          label="Jumlah Film"
          value={stats.movies}
          description="Konten bertipe movie"
          icon={Film}
        />
        <StatCard
          label="Jumlah Series"
          value={stats.series}
          description="Konten bertipe series"
          icon={Tv}
        />
        <StatCard
          label="Konten Unggulan"
          value={stats.featured}
          description="Ditampilkan di Hero Beranda"
          icon={Sparkles}
          accent
        />
      </div>

      {/* Featured Titles Overview */}
      <section className="rounded-2xl border border-slate-800/80 bg-[#121722] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              Judul Unggulan Aktif di Hero Beranda
            </h2>
            <p className="text-xs text-slate-400">
              Ubah status unggulan dari menu Kelola Katalog untuk memperbarui hero
              beranda public.
            </p>
          </div>
          <Link
            href="/admin/titles"
            className="text-xs font-semibold text-rose-400 hover:text-rose-300"
          >
            Atur di Katalog &rarr;
          </Link>
        </div>

        {featuredList.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 p-6 text-center text-sm text-slate-400">
            Belum ada judul yang ditandai sebagai unggulan.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredList.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#19202e] p-3"
              >
                <div className="h-14 w-10 shrink-0 overflow-hidden rounded-lg">
                  <SafeImage
                    src={item.posterUrl}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {item.type === "series" ? "Series" : "Film"} &bull;{" "}
                    {item.releaseYear}
                  </p>
                </div>
                <Link
                  href={`/admin/titles/${item.id}/edit`}
                  className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-rose-500/60 hover:text-white"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
