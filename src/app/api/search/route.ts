import { NextRequest } from "next/server";
import { rateLimit } from "@/lib/rateLimit";
import { searchTitles } from "@/lib/tmdb";

const MAX_QUERY_LENGTH = 100;

export async function GET(request: NextRequest) {
  const limited = rateLimit(request, "search");
  if (limited) return limited;

  const query = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH);
  try {
    return Response.json({ results: await searchTitles(query) });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Pencarian TMDB gagal." }, { status: 502 });
  }
}
