import { Link } from "@tanstack/react-router";
import { FolderOpen } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { Section, SectionHeading } from "@/components/site/section";
import { WorkCards, type WorkItem } from "@/components/site/work-cards";
import { Button } from "@/components/ui/button";

export function Projects({ projects }: { projects: WorkItem[] }) {
  return (
    <Section id="projects" className="bg-surface">
      <SectionHeading eyebrow="Portfolio" title="Our projects" />
      <div className="reveal mt-12">
        {projects.length ? (
          <>
            <WorkCards items={projects.slice(0, 3)} withEnquiry />
            <Button asChild variant="outline" size="xl" className="mt-8">
              <Link to="/portfolio">View portfolio</Link>
            </Button>
          </>
        ) : (
          <EmptyState
            icon={FolderOpen}
            title="Project showcase coming soon"
            text="Completed work will be featured here once it is ready to share."
            action={
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">Discuss your project</Link>
              </Button>
            }
          />
        )}
      </div>
    </Section>
  );
}
