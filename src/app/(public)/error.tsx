"use client";

import { TriangleAlert } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";

export default function PublicError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <EmptyState
      icon={TriangleAlert}
      headingLevel="h1"
      title="Halaman gagal dimuat"
      description="Data film sedang tidak bisa diambil. Coba lagi sebentar lagi."
    >
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-primary px-6 py-2.5 font-bold transition hover:bg-primary-hover"
      >
        Coba Lagi
      </button>
    </EmptyState>
  );
}
