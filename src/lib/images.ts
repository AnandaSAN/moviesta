export type ImageKind = "poster" | "backdrop" | "still";

/** Widths TMDB serves for each image type. */
const WIDTHS = {
  poster: [185, 342, 500, 780],
  backdrop: [300, 780, 1280],
  still: [185, 300],
} as const satisfies Record<ImageKind, readonly number[]>;

export function imageUrl<K extends ImageKind>(
  path: string,
  _kind: K,
  width: (typeof WIDTHS)[K][number]
): string {
  return `https://image.tmdb.org/t/p/w${width}${path}`;
}

export function imageSources(path: string, kind: ImageKind): { src: string; srcSet: string } {
  const candidates = WIDTHS[kind].map((width) => ({
    width,
    url: `https://image.tmdb.org/t/p/w${width}${path}`,
  }));
  return {
    src: candidates[1].url,
    srcSet: candidates.map(({ url, width }) => `${url} ${width}w`).join(", "),
  };
}
