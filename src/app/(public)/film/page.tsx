import type { Metadata } from "next";
import { BrowsePage } from "@/components/BrowsePage";

export const metadata: Metadata = { title: "Film" };

export default function FilmPage() {
  return <BrowsePage type="movie" />;
}
