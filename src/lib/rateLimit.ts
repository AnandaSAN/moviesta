import "server-only";

const WINDOW_MS = 60 * 1000;
const MAX_TRACKED_CLIENTS = 10_000;

/** Requests per minute for one visitor; for "titles" every requested id counts. */
const LIMITS = { search: 40, titles: 300, seasons: 40 };

// Kept in memory, so each server instance counts on its own and a restart starts over
const usage = new Map<string, { count: number; resetAt: number }>();

/** The last address is the one added by the nearest proxy; earlier ones can be made up. */
function clientAddress(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

function makeRoom(now: number) {
  if (usage.size < MAX_TRACKED_CLIENTS) return;
  usage.forEach((entry, key) => {
    if (entry.resetAt <= now) usage.delete(key);
  });
  if (usage.size >= MAX_TRACKED_CLIENTS) usage.clear();
}

/** Returns a 429 response when the visitor is over the limit, otherwise null. */
export function rateLimit(
  request: Request,
  bucket: keyof typeof LIMITS,
  cost = 1
): Response | null {
  const now = Date.now();
  const key = `${bucket}:${clientAddress(request)}`;
  let entry = usage.get(key);
  if (!entry || entry.resetAt <= now) {
    makeRoom(now);
    entry = { count: 0, resetAt: now + WINDOW_MS };
    usage.set(key, entry);
  }

  if (entry.count + cost > LIMITS[bucket]) {
    return Response.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar." },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) },
      }
    );
  }
  entry.count += cost;
  return null;
}
