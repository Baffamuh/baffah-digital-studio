import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import fullLogo from "@/assets/baffah-logo-full.webp.asset.json";
import { QuoteButton } from "@/components/site/quote-button";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-navy-foreground">
      <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-primary/35 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div className="animate-in duration-700 fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          <p className="text-xs font-bold tracking-[0.2em] text-navy-muted uppercase sm:text-sm">
            {site.name}
          </p>
          <h1 className="mt-6 text-[2.75rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block">Innovate.</span>
            <span className="block">Build.</span>
            <span className="block text-cyan">Transform.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-navy-muted sm:text-lg">
            Technology solutions for organisations ready to move forward, from AI and custom
            software to websites, online stores and mobile apps.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <QuoteButton variant="cyan" size="xl" />
            <Button asChild variant="outlineNavy" size="xl">
              <Link to="/" hash="services">
                Explore services
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[17rem] sm:max-w-xs lg:max-w-md">
          <img
            src={fullLogo.url}
            alt="Baffah Labs & Solutions logo"
            width={840}
            height={840}
            fetchPriority="high"
            className="aspect-square w-full rounded-full bg-background shadow-2xl ring-8 ring-cyan/20"
          />
        </div>
      </div>
    </section>
  );
}
