import Link from "next/link";
import { Clapperboard } from "lucide-react";

export function BrandLogo({ size = "md" }: { size?: "md" | "lg" }) {
  const large = size === "lg";
  return (
    <Link href="/" aria-label="Moviesta, ke beranda" className="inline-flex items-center gap-2 text-white">
      <Clapperboard className={large ? "h-9 w-9" : "h-6 w-6 sm:h-7 sm:w-7"} strokeWidth={2.25} />
      <span
        className={`font-bold uppercase tracking-tight ${large ? "text-3xl" : "text-lg sm:text-2xl"}`}
      >
        Moviesta
      </span>
    </Link>
  );
}
