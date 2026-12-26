import { createFileRoute, Link } from "@tanstack/react-router";
import { Package } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { WorkCards } from "@/components/site/work-cards";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () => pageHead("Products", "Products from Baffah Labs and Solutions."),
  loader: () => getProducts(),
  component: ProductsPage,
});

function ProductsPage() {
  const items = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Products" title="Our products" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        {items.length ? (
          <WorkCards items={items} />
        ) : (
          <EmptyState
            icon={Package}
            title="No products listed yet"
            text="Products will appear here once they are available."
            action={
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">Ask us a question</Link>
              </Button>
            }
          />
        )}
      </div>
    </main>
  );
}
