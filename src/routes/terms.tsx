import { createFileRoute, notFound } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms of Use",
      "The terms that apply when you use the Baffah Labs and Solutions website.",
    ),
  loader: async () => {
    const page = await getPage({ data: { slug: "terms" } });
    if (!page) throw notFound();
    return page;
  },
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage page={Route.useLoaderData()} />;
}
