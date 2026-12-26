import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHeader } from "@/components/site/page-header";
import { Process } from "@/components/site/process";
import { WhyUs } from "@/components/site/why-us";
import { getSettings } from "@/lib/content.functions";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", site.description),
  loader: () => getSettings(),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="Who we are" title={`About ${site.name}`} description={site.tagline} />
      <About />
      <WhyUs />
      <Process />
      <ContactCta settings={Route.useLoaderData()} />
    </main>
  );
}
