"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Info,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { Title } from "@/types/moviesta";

interface VideoPlayerDemoProps {
  item: Title;
  seasonParam?: number;
  episodeParam?: number;
}

export function VideoPlayerDemo({
  item,
  seasonParam,
  episodeParam,
}: VideoPlayerDemoProps) {
  const { watchHistory, recordWatchProgress } = useMoviesta();
  const hasStartedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(() => {
    const saved = watchHistory.find(
      (entry) =>
        entry.id === item.id &&
        entry.season === seasonParam &&
        entry.episode === episodeParam
    );
    return saved?.progress ?? 0;
  });
  const [quality, setQuality] = useState<"1080p" | "720p" | "480p">("1080p");

  // Simulate playback progress when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 350);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Save progress every 5% while playing, and immediately on pause or finish
  useEffect(() => {
    if (!hasStartedRef.current) return;
    if (isPlaying && progress % 5 !== 0) return;
    recordWatchProgress({
      id: item.id,
      progress,
      season: seasonParam,
      episode: episodeParam,
    });
  }, [isPlaying, progress, item.id, seasonParam, episodeParam, recordWatchProgress]);

  const togglePlay = () => {
    hasStartedRef.current = true;
    setIsPlaying((prev) => !prev);
  };

  const activeEpisode =
    item.type === "series" && seasonParam && episodeParam
      ? item.seasons
          ?.find((s) => s.seasonNumber === seasonParam)
          ?.episodes.find((e) => e.episodeNumber === episodeParam)
      : undefined;

  const formatTime = (percent: number) => {
    const totalSeconds = Math.round((percent / 100) * 150); // 2m 30s demo trailer
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/title/${item.id}`}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#121722] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-rose-500/50 hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Detail</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
          <Info className="h-3.5 w-3.5" />
          Mode Pemutar Demo (Simulasi Antarmuka — Bukan Streaming Sungguhan)
        </span>
      </div>

      {/* Simulated Player Viewport */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-black shadow-2xl">
        <div className="relative aspect-video w-full">
          <SafeImage
            src={item.backdropUrl || item.posterUrl}
            alt={`Pratinjau ${item.title}`}
            fallbackLabel={item.title}
            variant="backdrop"
            className={`h-full w-full transition duration-700 ${
              isPlaying ? "scale-105 brightness-75" : "brightness-50"
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/60" />

          {/* Center Play/Pause Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Jeda pemutar demo" : "Putar demo"}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-xl shadow-rose-500/40 transition hover:scale-105 hover:bg-rose-400 active:scale-95 sm:h-20 sm:w-20"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7 fill-current sm:h-8 sm:w-8" />
              ) : (
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
              )}
            </button>
            <p className="mt-4 text-sm font-semibold text-white sm:text-base">
              {isPlaying ? "Memutar Simulasi Trailer..." : "Klik untuk Memulai Simulasi Demo"}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {activeEpisode
                ? `Season ${seasonParam} • Episode ${episodeParam}: ${activeEpisode.title}`
                : `${item.title} (${item.releaseYear})`}
            </p>
          </div>

          {/* Bottom Controls */}
          <div className="absolute inset-x-0 bottom-0 space-y-3 p-4 sm:p-5">
            {/* Seekbar */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-300">
                {formatTime(progress)}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Garis waktu pemutar demo"
                className="h-1.5 flex-1 cursor-pointer accent-rose-500"
              />
              <span className="font-mono text-xs text-slate-400">02:30</span>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={isPlaying ? "Jeda" : "Putar"}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    hasStartedRef.current = true;
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label="Ulangi dari awal"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label={isMuted ? "Nyalakan suara simulasi" : "Bisukan suara simulasi"}
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-rose-400" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="demo-quality" className="sr-only">
                  Pilih kualitas simulasi
                </label>
                <select
                  id="demo-quality"
                  value={quality}
                  onChange={(e) =>
                    setQuality(e.target.value as "1080p" | "720p" | "480p")
                  }
                  className="rounded-lg border border-white/15 bg-black/60 px-2.5 py-1 text-xs font-medium text-white focus:border-rose-500 focus:outline-none"
                >
                  <option value="1080p">1080p HD (Demo)</option>
                  <option value="720p">720p (Demo)</option>
                  <option value="480p">480p (Demo)</option>
                </select>
                <span
                  title="Layar penuh dinonaktifkan pada mode demo"
                  className="rounded-lg bg-white/10 p-2 text-slate-400"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#121722] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white sm:text-2xl">{item.title}</h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
              {activeEpisode ? activeEpisode.synopsis : item.synopsis}
            </p>
          </div>
          <Link
            href={`/title/${item.id}`}
            className="shrink-0 rounded-xl border border-slate-700 bg-[#19202e] px-4 py-2 text-xs font-semibold text-white transition hover:border-rose-500 sm:text-sm"
          >
            Info Lengkap
          </Link>
        </div>
      </div>
    </div>
  );
}
