import { createFileRoute } from "@tanstack/react-router";
import { Layers } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { Process } from "@/components/site/process";
import { ServiceCards } from "@/components/site/service-cards";
import { useSiteText } from "@/components/site/use-site-text";
import { getServices } from "@/lib/content.functions";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", site.description),
  loader: () => getServices(),
  component: ServicesPage,
});

function ServicesPage() {
  const services = Route.useLoaderData();
  const text = useSiteText();

  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title={text("services_title")}
        description={text("services_description")}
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
