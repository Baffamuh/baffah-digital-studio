import { Link } from "@tanstack/react-router";

import { serviceIcon } from "@/lib/service-icons";

export type ServiceItem = { slug: string; title: string; description: string; icon: string };

export function ServiceCards({
  services,
  withQuoteLink = false,
}: {
  services: ServiceItem[];
  withQuoteLink?: boolean;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => {
        const Icon = serviceIcon(service.icon);
        return (
          <li
            key={service.slug}
            className="reveal flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-lg focus-within:border-primary/40 focus-within:shadow-lg"
          >
            <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
              <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg leading-snug font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            {withQuoteLink ? (
              <Link
                to="/contact"
                search={{ service: service.slug }}
                aria-label={`Request a quote for ${service.title}`}
                className="mt-auto pt-5 text-sm font-semibold text-primary hover:underline"
              >
                Request a quote
              </Link>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
