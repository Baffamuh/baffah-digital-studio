import { createFileRoute, notFound } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Baffah Labs and Solutions handles information collected through this website.",
    ),
  loader: async () => {
    const page = await getPage({ data: { slug: "privacy" } });
    if (!page) throw notFound();
    return page;
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage page={Route.useLoaderData()} />;
}
