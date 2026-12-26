import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { ContactCta } from "@/components/site/contact-cta";
import { Hero } from "@/components/site/hero";
import { Pricing } from "@/components/site/pricing";
import { Process } from "@/components/site/process";
import { Projects } from "@/components/site/projects";
import { Services } from "@/components/site/services";
import { WhyUs } from "@/components/site/why-us";
import { getProjects, getServices, getSettings } from "@/lib/content.functions";
import { site } from "@/lib/site";

const title = `${site.name} | ${site.tagline}`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: site.description },
      { property: "og:title", content: title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async () => {
    const [services, projects, settings] = await Promise.all([
      getServices(),
      getProjects(),
      getSettings(),
    ]);
    return { services, projects, settings };
  },
  component: Index,
});

function Index() {
  const { services, projects, settings } = Route.useLoaderData();

  return (
    <main>
      <Hero />
      <About />
      <Services services={services} />
      <WhyUs />
      <Projects projects={projects} />
      <Process />
      <Pricing />
      <ContactCta settings={settings} />
    </main>
  );
}
