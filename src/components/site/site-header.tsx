import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/logo";
import { QuoteButton } from "@/components/site/quote-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { moreLinks, navLinks, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "!text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <QuoteButton className="hidden lg:inline-flex" size="lg" />

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[85%] flex-col overflow-y-auto">
            <SheetTitle className="font-display">Menu</SheetTitle>
            <SheetDescription>{site.tagline}</SheetDescription>
            <nav aria-label="Mobile" className="flex flex-col">
              {moreLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={close}
                  className="border-b py-3 text-base font-semibold hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <QuoteButton size="xl" onClick={close} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
