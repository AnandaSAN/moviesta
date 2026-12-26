import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
  /** Use "h1" when this replaces the whole page content. */
  headingLevel?: "h1" | "h2";
  children?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  headingLevel: Heading = "h2",
  children,
}: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <Icon className="h-12 w-12 text-white/60" strokeWidth={1.5} />
      <Heading className="mt-5 text-2xl font-bold">{title}</Heading>
      <p className="mt-2 leading-relaxed text-white/70">{description}</p>
      {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
