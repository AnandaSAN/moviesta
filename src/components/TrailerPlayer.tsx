"use client";

import Link from "next/link";
import { ArrowLeft, Play, VideoOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { useMoviesta } from "@/context/MoviestaContext";
import { loadYouTubeApi, YouTubePlayer } from "@/lib/youtube";
import { Title } from "@/types/moviesta";

const SAVE_INTERVAL_MS = 3000;

function YouTubeEmbed({ item, videoKey }: { item: Title; videoKey: string }) {
  const { watchHistory, recordWatchProgress } = useMoviesta();
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  // Only the position at the moment playback starts matters
  const [startPercent] = useState(
    () => watchHistory.find((entry) => entry.id === item.id)?.progress ?? 0
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let player: YouTubePlayer | undefined;
    let timer: number | undefined;

    const save = () => {
      if (!player) return;
      const duration = player.getDuration();
      if (!duration) return;
      const progress = Math.round((player.getCurrentTime() / duration) * 100);
      recordWatchProgress({ id: item.id, progress });
    };

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        // YouTube replaces this node with its iframe, so React must not own it
        const mount = document.createElement("div");
        container.replaceChildren(mount);
        player = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          videoId: videoKey,
          playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
          events: {
            onReady: ({ target }) => {
              if (startPercent > 0) {
                target.seekTo((target.getDuration() * startPercent) / 100, true);
              }
            },
            onStateChange: ({ data }) => {
              window.clearInterval(timer);
              if (data === YT.PlayerState.PLAYING) {
                timer = window.setInterval(save, SAVE_INTERVAL_MS);
              } else if (data === YT.PlayerState.PAUSED) {
                save();
              } else if (data === YT.PlayerState.ENDED) {
                recordWatchProgress({ id: item.id, progress: 100 });
              }
            },
            onError: () => setFailed(true),
          },
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      player?.destroy?.();
    };
  }, [item.id, videoKey, startPercent, recordWatchProgress]);

  if (failed) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <p>Trailer ini tidak bisa diputar di sini.</p>
        <a
          href={`https://www.youtube.com/watch?v=${videoKey}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
        >
          Buka di YouTube
        </a>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />;
}

export function TrailerPlayer({ item }: { item: Title }) {
  const [started, setStarted] = useState(false);

  return (
    <div className="public-container max-w-6xl pb-20 pt-6 lg:pt-8">
      <Link
        href={`/title/${item.id}`}
        className="inline-flex items-center gap-2 text-white/80 transition hover:text-white"
      >
        <ArrowLeft className="h-5 w-5" />
        Kembali ke detail
      </Link>

      <div className="relative mt-5 aspect-video overflow-hidden rounded-lg bg-black">
        {started && item.trailerKey ? (
          <YouTubeEmbed item={item} videoKey={item.trailerKey} />
        ) : (
          <>
            <SafeImage
              path={item.backdropPath}
              kind="backdrop"
              sizes="(min-width: 72rem) 72rem, 100vw"
              alt=""
              priority
              className="h-full w-full brightness-50"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
              {item.trailerKey ? (
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  aria-label={`Putar trailer ${item.title}`}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-canvas transition hover:scale-105 sm:h-20 sm:w-20"
                >
                  <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
                </button>
              ) : (
                <>
                  <VideoOff className="h-10 w-10" strokeWidth={1.5} />
                  <p>Trailer belum tersedia untuk judul ini.</p>
                </>
              )}
            </div>
          </>
        )}
      </div>

      <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{item.title}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-white/80">{item.synopsis}</p>
    </div>
  );
}
