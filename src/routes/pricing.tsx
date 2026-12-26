import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { Pricing } from "@/components/site/pricing";
import { QuoteButton } from "@/components/site/quote-button";
import { getPricingPlans } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead("Pricing", "Request a quote based on the services and features your project needs."),
  loader: () => getPricingPlans(),
  component: PricingPage,
});

function PricingPage() {
  const plans = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Pricing" title="Pricing and quotes" />
      {plans.length ? (
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 pt-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <li key={plan.id} className="flex flex-col rounded-2xl border bg-card p-7">
              <h2 className="text-xl font-semibold">{plan.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <p className="mt-5 font-display text-2xl font-bold">{plan.price_label}</p>
              <ul className="my-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-muted-foreground">
                    <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <QuoteButton size="xl" className="mt-auto" />
            </li>
          ))}
        </ul>
      ) : null}
      <Pricing />
    </main>
  );
}
