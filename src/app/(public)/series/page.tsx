import type { Metadata } from "next";
import { BrowsePage } from "@/components/BrowsePage";

export const metadata: Metadata = { title: "Series" };

export default function SeriesPage() {
  return <BrowsePage type="series" />;
}
