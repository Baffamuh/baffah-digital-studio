import { Link } from "@tanstack/react-router";
import { FolderOpen } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <Section id="projects" className="bg-surface">
      <SectionHeading eyebrow="Portfolio" title="Our projects" />
      <div className="reveal mt-12 flex flex-col items-center rounded-2xl border border-dashed border-primary/30 bg-card px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-surface text-primary">
          <FolderOpen className="size-7" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-xl font-semibold">Project showcase coming soon</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
          Completed work will be featured here once it is ready to share.
        </p>
        <Button asChild variant="outline" size="xl" className="mt-8">
          <Link to="/" hash="contact">
            Discuss your project
          </Link>
        </Button>
      </div>
    </Section>
  );
}
