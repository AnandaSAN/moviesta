"use client";

import { useEffect, useRef } from "react";

interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Render it only while open. The native dialog handles focus trapping and Escape. */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-white/15 bg-canvas p-6 text-white backdrop:bg-black/75"
    >
      <h2 id="confirm-dialog-title" className="text-xl font-bold">
        {title}
      </h2>
      <p id="confirm-dialog-description" className="mt-2 leading-relaxed text-white/80">
        {description}
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full bg-panel px-5 py-2.5 text-sm font-bold transition hover:bg-panel-hover"
        >
          Batal
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-full bg-badge px-5 py-2.5 text-sm font-bold transition hover:brightness-125"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
