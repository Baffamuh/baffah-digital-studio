import { createFileRoute, Link } from "@tanstack/react-router";
import { FolderOpen } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { WorkCards } from "@/components/site/work-cards";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({
  head: () => pageHead("Portfolio", "Projects completed by Baffah Labs and Solutions."),
  loader: () => getProjects(),
  component: PortfolioPage,
});

function PortfolioPage() {
  const items = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Our work" title="Our projects" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        {items.length ? (
          <WorkCards items={items} />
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
    </main>
  );
}
