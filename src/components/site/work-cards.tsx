import { ArrowUpRight } from "lucide-react";

export type WorkItem = {
  id: string;
  title: string;
  summary: string;
  url: string | null;
  image: string | null;
};

/** Cards for published projects and products. */
export function WorkCards({ items }: { items: WorkItem[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="overflow-hidden rounded-xl border bg-card">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          ) : null}
          <div className="p-6">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
            {item.url?.startsWith("https://") ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Visit
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
