export function PosterGridSkeleton({ count }: { count: number }) {
  return (
    <div className="poster-grid" aria-hidden="true">
      {Array.from({ length: count }, (_, idx) => (
        <div key={idx} className="aspect-[9/14] animate-pulse rounded-lg bg-panel" />
      ))}
    </div>
  );
}
