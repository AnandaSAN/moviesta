import { rateLimit } from "@/lib/rateLimit";
import { getSeasonEpisodes } from "@/lib/tmdb";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string; season: string }> }
) {
  const limited = rateLimit(request, "seasons");
  if (limited) return limited;

  const { id, season } = await params;
  try {
    const episodes = await getSeasonEpisodes(id, Number(season));
    if (!episodes) return Response.json({ error: "Season tidak ditemukan." }, { status: 404 });
    return Response.json({ episodes });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Data TMDB tidak bisa dimuat." }, { status: 502 });
  }
}
