import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHeader } from "@/components/site/page-header";
import { Process } from "@/components/site/process";
import { Team } from "@/components/site/team";
import { Testimonials } from "@/components/site/testimonials";
import { WhyUs } from "@/components/site/why-us";
import { getSettings, getTeam, getTestimonials } from "@/lib/content.functions";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", site.description),
  loader: async () => {
    const [settings, team, testimonials] = await Promise.all([
      getSettings(),
      getTeam(),
      getTestimonials(),
    ]);
    return { settings, team, testimonials };
  },
  component: AboutPage,
});

function AboutPage() {
  const { settings, team, testimonials } = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Who we are" title={`About ${site.name}`} description={site.tagline} />
      <About />
      <WhyUs />
      <Team members={team} />
      <Process />
      <Testimonials items={testimonials} />
      <ContactCta settings={settings} />
    </main>
  );
}
