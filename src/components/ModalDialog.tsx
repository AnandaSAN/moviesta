"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";

interface ModalDialogProps {
  label: string;
  onClose: () => void;
  className: string;
  children: ReactNode;
}

/**
 * Render it only while open. The native dialog handles focus trapping and Escape, and gives
 * focus back to the button that opened it.
 */
export function ModalDialog({ label, onClose, className, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // The content covers the whole dialog, so only backdrop clicks target the dialog itself
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`overflow-hidden bg-canvas text-white backdrop:bg-black/75 ${className}`}
    >
      {children}
    </dialog>
  );
}
