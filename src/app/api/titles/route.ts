import { NextRequest } from "next/server";
import { rateLimit } from "@/lib/rateLimit";
import { getTitles } from "@/lib/tmdb";

const MAX_IDS = 50;

export async function GET(request: NextRequest) {
  const ids = [...new Set(request.nextUrl.searchParams.get("ids")?.split(",").filter(Boolean))];
  if (ids.length === 0 || ids.length > MAX_IDS) {
    return Response.json({ error: `Kirim 1 sampai ${MAX_IDS} ID.` }, { status: 400 });
  }
  const limited = rateLimit(request, "titles", ids.length);
  if (limited) return limited;

  try {
    return Response.json(await getTitles(ids));
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Data TMDB tidak bisa dimuat." }, { status: 502 });
  }
}
