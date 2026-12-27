import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TitleDetails } from "@/components/TitleDetails";
import { DEFAULT_CURATION } from "@/data/curation";
import { imageUrl } from "@/lib/images";
import { getSeasonEpisodes, getTitleDetail } from "@/lib/tmdb";

// Wait for the finished page instead of streaming a shell, so an unknown id returns a real 404
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return DEFAULT_CURATION.filter((item) => item.featured).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/title/[id]">): Promise<Metadata> {
  const detail = await getTitleDetail((await params).id);
  if (!detail) return { title: "Tidak Ditemukan" };

  const { title } = detail;
  const image = title.backdropPath && imageUrl(title.backdropPath, "backdrop", 1280);
  return {
    title: title.title,
    description: title.synopsis,
    openGraph: {
      title: title.title,
      description: title.synopsis,
      images: image ? [image] : undefined,
    },
  };
}

export default async function TitlePage({ params }: PageProps<"/title/[id]">) {
  const { id } = await params;
  const detail = await getTitleDetail(id);
  if (!detail) notFound();

  const firstSeason = detail.seasons[0];
  // Without episodes the rest of the page is still useful
  const firstEpisodes = firstSeason
    ? await getSeasonEpisodes(id, firstSeason.seasonNumber).catch(() => null)
    : null;

  return <TitleDetails detail={detail} firstEpisodes={firstEpisodes} />;
}
