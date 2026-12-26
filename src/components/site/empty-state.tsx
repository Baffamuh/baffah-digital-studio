import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icon: Icon,
  title,
  text,
  action,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-primary/30 bg-card px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-surface text-primary">
        <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{text}</p>
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
