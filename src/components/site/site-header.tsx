import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/logo";
import { QuoteButton } from "@/components/site/quote-button";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
    <header className="sticky top-0 z-40 border-b bg-background/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks
            .filter((link) => ["/about", "/services", "/portfolio", "/contact"].includes(link.to))
            .map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                activeProps={{ className: "bg-accent !text-primary" }}
              >
                {link.label}
              </Link>
            ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-muted-foreground">
                More <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
              {moreLinks
                .filter((link) => ["/products", "/pricing", "/blog", "/faq"].includes(link.to))
                .map((link) => (
                  <DropdownMenuItem key={link.to} asChild className="rounded-lg py-3">
                    <Link to={link.to}>{link.label}</Link>
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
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
                  className="rounded-lg px-3 py-3.5 text-base font-semibold hover:bg-accent hover:text-primary"
                  activeProps={{ className: "bg-accent text-primary" }}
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
