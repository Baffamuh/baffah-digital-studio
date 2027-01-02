import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export type WorkItem = {
  id: string;
  title: string;
  summary: string;
  url: string | null;
  image: string | null;
  price?: string;
  forSale?: boolean;
};

/** Cards for published projects and products. */
export function WorkCards({
  items,
  withEnquiry = false,
}: {
  items: WorkItem[];
  withEnquiry?: boolean;
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const link = item.url && /^https?:\/\//i.test(item.url) ? item.url : null;
        return (
          <li
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-xl focus-within:border-primary/40 focus-within:shadow-xl"
          >
            {link ? (
              <div className="flex items-center gap-1.5 border-b bg-navy px-4 py-3">
                <span className="size-2 shrink-0 rounded-full bg-navy-muted" aria-hidden="true" />
                <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span className="size-2 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                <span className="ml-2 min-w-0 truncate text-xs text-navy-foreground">
                  {new URL(link).hostname}
                </span>
              </div>
            ) : null}
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            ) : null}
            <div className="flex flex-1 flex-col items-start p-6 sm:p-7">
              {item.forSale ? (
                <p className="mb-3 rounded-full bg-cyan px-3 py-1 text-xs font-bold text-navy">
                  For sale
                </p>
              ) : null}
              <h2 className="text-xl leading-snug font-semibold break-words">{item.title}</h2>
              {item.summary ? (
                <p className="mt-2 text-sm leading-relaxed break-words text-muted-foreground">
                  {item.summary}
                </p>
              ) : null}
              {item.price ? (
                <p className="mt-4 text-lg font-bold break-words text-primary">{item.price}</p>
              ) : null}
              {link || withEnquiry ? (
                <div className="mt-auto grid w-full gap-2 pt-6">
                  {withEnquiry ? (
                    <Button asChild className="h-11 w-full rounded-lg">
                      <Link to="/contact" search={{ project: item.id }}>
                        Enquire about this project
                      </Link>
                    </Button>
                  ) : null}
                  {link ? (
                    <Button
                      asChild
                      variant="outline"
                      className="h-11 w-full justify-between rounded-lg group-hover:border-primary/40 group-hover:text-primary"
                    >
                      <a href={link} target="_blank" rel="noopener noreferrer">
                        Visit live site
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
