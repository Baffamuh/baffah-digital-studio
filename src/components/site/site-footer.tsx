import { getRouteApi, Link } from "@tanstack/react-router";

import { Logo } from "@/components/site/logo";
import { moreLinks, site } from "@/lib/site";

const rootRoute = getRouteApi("__root__");

export function SiteFooter() {
  const services = rootRoute.useLoaderData()?.footerServices ?? [];

  return (
    <footer className="border-t border-navy-foreground/10 bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1.4fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 text-sm font-bold tracking-[0.18em] text-cyan uppercase">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
            {moreLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-navy-muted transition-colors hover:text-cyan"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {services.length ? (
          <div>
            <h2 className="text-sm font-semibold">Services</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug} className="text-sm text-navy-muted">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-6 text-xs text-navy-muted sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <Link to="/privacy" className="hover:text-cyan">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-cyan">
              Terms
            </Link>
            <Link to="/auth" className="hover:text-cyan">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
