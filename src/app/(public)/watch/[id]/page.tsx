import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrailerPlayer } from "@/components/TrailerPlayer";
import { DEFAULT_CURATION } from "@/data/curation";
import { getTitleDetail } from "@/lib/tmdb";

// Wait for the finished page instead of streaming a shell, so an unknown id returns a real 404
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return DEFAULT_CURATION.filter((item) => item.featured).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/watch/[id]">): Promise<Metadata> {
  const detail = await getTitleDetail((await params).id);
  return { title: detail ? `Trailer ${detail.title.title}` : "Tidak Ditemukan" };
}

export default async function WatchPage({ params }: PageProps<"/watch/[id]">) {
  const detail = await getTitleDetail((await params).id);
  if (!detail) notFound();
  return <TrailerPlayer key={detail.title.id} item={detail.title} />;
}
