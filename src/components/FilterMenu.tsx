"use client";

import { ChevronDown } from "lucide-react";
import { MouseEvent, ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { useDismiss } from "@/lib/useDismiss";

interface FilterMenuProps {
  label: string;
  /** How many options are chosen; 0 leaves the button in its neutral state. */
  activeCount?: number;
  align?: "left" | "right";
  panelClassName: string;
  /** Close as soon as an option is clicked, for menus with a single choice. */
  closeOnSelect?: boolean;
  children: ReactNode;
}

/** A pill button that opens its options in a panel below it. */
export function FilterMenu({
  label,
  activeCount = 0,
  align = "left",
  panelClassName,
  closeOnSelect = false,
  children,
}: FilterMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useDismiss(open, setOpen, containerRef, buttonRef);

  // Next.js keeps hidden pages mounted; without this the panel is still open when coming back
  useLayoutEffect(() => () => setOpen(false), []);

  const handlePanelClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!closeOnSelect || !(e.target as Element).closest("button")) return;
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`inline-flex h-11 items-center gap-2 rounded-full border bg-panel pl-5 pr-4 text-sm transition ${
          open || activeCount > 0 ? "border-white" : "border-white/20 hover:border-white/50"
        }`}
      >
        {label}
        {activeCount > 0 && (
          <span className="min-w-5 rounded-full bg-white px-1.5 text-center text-xs font-bold leading-5 text-canvas">
            {activeCount}
          </span>
        )}
        <ChevronDown
          className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div
          id={panelId}
          onClick={handlePanelClick}
          className={`absolute top-full z-30 mt-2 rounded-xl border border-white/15 bg-canvas shadow-xl shadow-black/60 ${
            align === "right" ? "right-0" : "left-0"
          } ${panelClassName}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
