export function releaseYear(item: { releaseDate: string }): string {
  return item.releaseDate.slice(0, 4);
}

export function formatRating(rating: number): string {
  return rating > 0 ? rating.toFixed(1) : "–";
}

export function typeLabel(type: "movie" | "series"): string {
  return type === "series" ? "Series" : "Film";
}
