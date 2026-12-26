import { createFileRoute } from "@tanstack/react-router";
import { Layers } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { Process } from "@/components/site/process";
import { ServiceCards } from "@/components/site/service-cards";
import { getServices } from "@/lib/content.functions";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", site.description),
  loader: () => getServices(),
  component: ServicesPage,
});

function ServicesPage() {
  const services = Route.useLoaderData();

  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="What we can help you with"
        description="Choose a single service or combine several into one project."
      />
      <div className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          {services.length ? (
            <ServiceCards services={services} withQuoteLink />
          ) : (
            <EmptyState
              icon={Layers}
              title="Services are being updated"
              text="Please check back shortly."
            />
          )}
        </div>
      </div>
      <Process />
    </main>
  );
}
