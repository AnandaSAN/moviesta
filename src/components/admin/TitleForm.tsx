"use client";

import Link from "next/link";
import { Plus, Save, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { ALL_GENRES } from "@/data/titles";
import { ContentType, Episode, Season, Title, TitleFormValues } from "@/types/moviesta";

interface TitleFormProps {
  initialData?: Title;
  submitLabel: string;
  onSubmit: (values: TitleFormValues) => void;
}

interface FormErrors {
  title?: string;
  type?: string;
  synopsis?: string;
  releaseYear?: string;
  rating?: string;
  posterUrl?: string;
}

export function TitleForm({ initialData, submitLabel, onSubmit }: TitleFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [type, setType] = useState<ContentType>(initialData?.type ?? "movie");
  const [synopsis, setSynopsis] = useState(initialData?.synopsis ?? "");
  const [posterUrl, setPosterUrl] = useState(initialData?.posterUrl ?? "");
  const [backdropUrl, setBackdropUrl] = useState(initialData?.backdropUrl ?? "");
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    initialData?.genres ?? ["Drama"]
  );
  const [releaseYear, setReleaseYear] = useState(
    initialData?.releaseYear ? String(initialData.releaseYear) : "2025"
  );
  const [rating, setRating] = useState(
    initialData?.rating !== undefined ? String(initialData.rating) : "8.0"
  );
  const [duration, setDuration] = useState(initialData?.duration ?? "");
  const [castInput, setCastInput] = useState(
    initialData?.cast ? initialData.cast.join(", ") : ""
  );
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [popularity, setPopularity] = useState(
    initialData?.popularity !== undefined ? String(initialData.popularity) : "80"
  );

  const [episodes, setEpisodes] = useState<Episode[]>(
    initialData?.seasons?.[0]?.episodes ?? []
  );

  const [errors, setErrors] = useState<FormErrors>({});

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleAddEpisode = () => {
    const nextNum = episodes.length + 1;
    setEpisodes((prev) => [
      ...prev,
      {
        id: `ep-${Date.now()}-${nextNum}`,
        episodeNumber: nextNum,
        title: `Episode ${nextNum}`,
        duration: "45m",
        synopsis: "Ringkasan episode baru.",
      },
    ]);
  };

  const handleEpisodeChange = (
    index: number,
    field: keyof Episode,
    value: string | number
  ) => {
    setEpisodes((prev) =>
      prev.map((ep, idx) => (idx === index ? { ...ep, [field]: value } : ep))
    );
  };

  const handleRemoveEpisode = (index: number) => {
    setEpisodes((prev) =>
      prev
        .filter((_, idx) => idx !== index)
        .map((ep, idx) => ({ ...ep, episodeNumber: idx + 1 }))
    );
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = "Judul wajib diisi.";
    }
    if (type !== "movie" && type !== "series") {
      nextErrors.type = "Tipe konten harus Film atau Series.";
    }
    if (!synopsis.trim() || synopsis.trim().length < 15) {
      nextErrors.synopsis = "Sinopsis wajib diisi (minimal 15 karakter).";
    }

    const yearNum = Number(releaseYear);
    if (!releaseYear.trim() || Number.isNaN(yearNum) || yearNum < 1900 || yearNum > 2035) {
      nextErrors.releaseYear = "Tahun rilis harus antara 1900 dan 2035.";
    }

    const ratingNum = Number(rating);
    if (!rating.trim() || Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
      nextErrors.rating = "Rating harus bernilai antara 0.0 hingga 10.0.";
    }

    if (!posterUrl.trim()) {
      nextErrors.posterUrl = "URL poster wajib diisi.";
    } else if (!/^https?:\/\/.+/i.test(posterUrl.trim()) && !posterUrl.trim().startsWith("/")) {
      nextErrors.posterUrl = "Masukkan URL gambar yang valid (http:// atau https://).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const castList = castInput
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const seasons: Season[] | undefined =
      type === "series" && episodes.length > 0
        ? [
            {
              seasonNumber: 1,
              title: "Season 1",
              episodes,
            },
          ]
        : initialData?.seasons;

    onSubmit({
      title: title.trim(),
      type,
      synopsis: synopsis.trim(),
      posterUrl: posterUrl.trim(),
      backdropUrl: backdropUrl.trim() || posterUrl.trim(),
      genres: selectedGenres.length > 0 ? selectedGenres : ["Drama"],
      releaseYear: Number(releaseYear),
      rating: Math.round(Number(rating) * 10) / 10,
      duration: duration.trim() || (type === "series" ? "1 Season" : "1j 50m"),
      cast: castList.length > 0 ? castList : ["Pemeran Demo"],
      featured,
      popularity: Math.min(100, Math.max(1, Number(popularity) || 80)),
      seasons: type === "series" ? seasons : undefined,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-slate-800/80 bg-[#121722] p-5 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Title */}
        <div className="sm:col-span-2">
          <label htmlFor="field-title" className="block text-sm font-medium text-slate-200">
            Judul <span className="text-rose-400">*</span>
          </label>
          <input
            id="field-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Eclipse of Neo Jakarta"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
          {errors.title && <p className="mt-1 text-xs text-rose-400">{errors.title}</p>}
        </div>

        {/* Type */}
        <div>
          <label htmlFor="field-type" className="block text-sm font-medium text-slate-200">
            Tipe Konten <span className="text-rose-400">*</span>
          </label>
          <select
            id="field-type"
            value={type}
            onChange={(e) => setType(e.target.value as ContentType)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none"
          >
            <option value="movie">Film (Movie)</option>
            <option value="series">Series</option>
          </select>
          {errors.type && <p className="mt-1 text-xs text-rose-400">{errors.type}</p>}
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="field-duration" className="block text-sm font-medium text-slate-200">
            Durasi / Info Season
          </label>
          <input
            id="field-duration"
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder={type === "series" ? "Contoh: 2 Season" : "Contoh: 2j 10m"}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        {/* Release Year */}
        <div>
          <label htmlFor="field-year" className="block text-sm font-medium text-slate-200">
            Tahun Rilis <span className="text-rose-400">*</span>
          </label>
          <input
            id="field-year"
            type="number"
            min={1900}
            max={2035}
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none"
          />
          {errors.releaseYear && (
            <p className="mt-1 text-xs text-rose-400">{errors.releaseYear}</p>
          )}
        </div>

        {/* Rating */}
        <div>
          <label htmlFor="field-rating" className="block text-sm font-medium text-slate-200">
            Rating (0.0 – 10.0) <span className="text-rose-400">*</span>
          </label>
          <input
            id="field-rating"
            type="number"
            step="0.1"
            min={0}
            max={10}
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none"
          />
          {errors.rating && <p className="mt-1 text-xs text-rose-400">{errors.rating}</p>}
        </div>

        {/* Poster URL */}
        <div className="sm:col-span-2">
          <label htmlFor="field-poster" className="block text-sm font-medium text-slate-200">
            URL Poster <span className="text-rose-400">*</span>
          </label>
          <input
            id="field-poster"
            type="url"
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
          {errors.posterUrl && (
            <p className="mt-1 text-xs text-rose-400">{errors.posterUrl}</p>
          )}
        </div>

        {/* Backdrop URL */}
        <div className="sm:col-span-2">
          <label htmlFor="field-backdrop" className="block text-sm font-medium text-slate-200">
            URL Backdrop (opsional, default memakai URL poster)
          </label>
          <input
            id="field-backdrop"
            type="url"
            value={backdropUrl}
            onChange={(e) => setBackdropUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        {/* Synopsis */}
        <div className="sm:col-span-2">
          <label htmlFor="field-synopsis" className="block text-sm font-medium text-slate-200">
            Sinopsis <span className="text-rose-400">*</span>
          </label>
          <textarea
            id="field-synopsis"
            rows={4}
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            placeholder="Tuliskan sinopsis singkat dan menarik..."
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
          {errors.synopsis && (
            <p className="mt-1 text-xs text-rose-400">{errors.synopsis}</p>
          )}
        </div>

        {/* Genres */}
        <div className="sm:col-span-2">
          <span className="block text-sm font-medium text-slate-200">Genre</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALL_GENRES.map((genre) => {
              const selected = selectedGenres.includes(genre);
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => toggleGenre(genre)}
                  aria-pressed={selected}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    selected
                      ? "border-rose-500 bg-rose-500/20 text-rose-300"
                      : "border-slate-700 bg-[#19202e] text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cast */}
        <div>
          <label htmlFor="field-cast" className="block text-sm font-medium text-slate-200">
            Pemeran (pisahkan dengan koma)
          </label>
          <input
            id="field-cast"
            type="text"
            value={castInput}
            onChange={(e) => setCastInput(e.target.value)}
            placeholder="Reza Rahadian, Tara Basro, Iko Uwais"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        {/* Popularity */}
        <div>
          <label htmlFor="field-popularity" className="block text-sm font-medium text-slate-200">
            Skor Popularitas (1 – 100)
          </label>
          <input
            id="field-popularity"
            type="number"
            min={1}
            max={100}
            value={popularity}
            onChange={(e) => setPopularity(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#19202e] px-3.5 py-2.5 text-sm text-white focus:border-rose-500 focus:outline-none"
          />
        </div>

        {/* Featured */}
        <div className="sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700/80 bg-[#19202e] px-4 py-3">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 rounded accent-rose-500"
            />
            <div>
              <span className="block text-sm font-semibold text-white">
                Tandai sebagai Konten Unggulan (Hero Beranda)
              </span>
              <span className="text-xs text-slate-400">
                Judul unggulan akan ditampilkan di banner utama halaman beranda public.
              </span>
            </div>
          </label>
        </div>
      </div>

      {/* Optional episodes for series */}
      {type === "series" && (
        <div className="space-y-4 border-t border-slate-800 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Episode Season 1 (Opsional)
              </h2>
              <p className="text-xs text-slate-400">
                Tambahkan daftar episode yang akan muncul di halaman detail series.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddEpisode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#19202e] px-3 py-1.5 text-xs font-semibold text-white transition hover:border-rose-500"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Episode</span>
            </button>
          </div>

          {episodes.length > 0 && (
            <div className="space-y-3">
              {episodes.map((ep, idx) => (
                <div
                  key={ep.id}
                  className="grid gap-3 rounded-xl border border-slate-800 bg-[#19202e] p-4 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <label className="text-xs text-slate-400">
                      Judul Episode {ep.episodeNumber}
                    </label>
                    <input
                      type="text"
                      value={ep.title}
                      onChange={(e) => handleEpisodeChange(idx, "title", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-700 bg-[#121722] px-3 py-1.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs text-slate-400">Durasi</label>
                    <input
                      type="text"
                      value={ep.duration}
                      onChange={(e) =>
                        handleEpisodeChange(idx, "duration", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-slate-700 bg-[#121722] px-3 py-1.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="text-xs text-slate-400">Sinopsis Singkat</label>
                    <input
                      type="text"
                      value={ep.synopsis}
                      onChange={(e) =>
                        handleEpisodeChange(idx, "synopsis", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-slate-700 bg-[#121722] px-3 py-1.5 text-xs text-white focus:border-rose-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end justify-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => handleRemoveEpisode(idx)}
                      aria-label={`Hapus episode ${ep.episodeNumber}`}
                      className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Form Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-6">
        <Link
          href="/admin/titles"
          className="rounded-xl border border-slate-700 bg-[#19202e] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:text-white"
        >
          Batal
        </Link>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-400"
        >
          <Save className="h-4 w-4" />
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
