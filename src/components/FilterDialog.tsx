"use client";

import { X } from "lucide-react";
import { FilterControls, OptionChips, useFilterOptions } from "@/components/filterOptions";
import { ModalDialog } from "@/components/ModalDialog";

interface FilterDialogProps extends FilterControls {
  /** Titles left with the current choices. */
  resultCount: number;
  canReset: boolean;
  onClear: () => void;
  onClose: () => void;
}

/** Every filter in one pop-up; a bottom sheet on phones. Render it only while open. */
export function FilterDialog({
  resultCount,
  canReset,
  onClear,
  onClose,
  ...controls
}: FilterDialogProps) {
  const { genreOptions, decadeOptions, ratingOptions, sortOptions } = useFilterOptions(controls);
  const sections = [
    { title: "Urutkan", options: sortOptions },
    { title: "Genre", options: genreOptions },
    { title: "Tahun rilis", options: decadeOptions },
    { title: "Rating", options: ratingOptions },
  ];

  return (
    <ModalDialog
      label="Filter dan urutan"
      onClose={onClose}
      className="mx-auto mb-0 mt-auto max-h-[85dvh] w-full max-w-full rounded-t-2xl sm:my-auto sm:max-w-xl sm:rounded-2xl sm:border sm:border-white/15"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-white/15 py-3 pl-5 pr-3">
          <h2 className="text-lg font-bold">Filter</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup filter"
            className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain p-5">
          {sections.map((section) => (
            <section key={section.title}>
              <h3 className="mb-3 font-bold">{section.title}</h3>
              <OptionChips options={section.options} />
            </section>
          ))}
        </div>
        <div className="flex shrink-0 gap-3 border-t border-white/15 p-4">
          <button
            type="button"
            onClick={onClear}
            disabled={!canReset}
            className="rounded-full bg-panel px-6 py-3 text-sm font-bold transition enabled:hover:bg-panel-hover disabled:opacity-40"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-primary px-6 py-3 text-sm font-bold transition hover:bg-primary-hover"
          >
            Tampilkan {resultCount} judul
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
