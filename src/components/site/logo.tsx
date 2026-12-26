import { Link } from "@tanstack/react-router";

import emblem from "@/assets/baffah-emblem.webp.asset.json";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Emblem cropped from the company logo, paired with a legible wordmark for small sizes. */
export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      to="/"
      hash="top"
      aria-label={`${site.name} home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <img
        src={emblem.url}
        alt=""
        width={256}
        height={256}
        className="size-12 shrink-0 rounded-full bg-background"
      />
      <span className="flex flex-col font-display leading-none">
        <span className="text-lg font-bold tracking-wide">BAFFAH</span>
        <span className="mt-1 text-[0.625rem] font-semibold tracking-[0.14em] whitespace-nowrap">
          <span className={inverted ? "text-cyan" : "text-primary"}>LABS</span> &amp; SOLUTIONS
        </span>
      </span>
    </Link>
  );
}
