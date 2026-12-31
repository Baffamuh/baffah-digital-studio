import { Check } from "lucide-react";

import { QuoteButton } from "@/components/site/quote-button";
import { Section, SectionHeading } from "@/components/site/section";
import { useSiteText } from "@/components/site/use-site-text";

const factors = [
  "The service or services you need",
  "Features and level of complexity",
  "Connections to other tools or systems",
  "Your preferred timeline",
  "Training and help needed after launch",
];

export function Pricing() {
  const text = useSiteText();

  return (
    <Section id="pricing">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          eyebrow="Pricing"
          title={text("pricing_title")}
          description={text("pricing_description")}
        />
        <div className="reveal rounded-2xl border bg-surface p-7 sm:p-9">
          <h3 className="text-lg font-semibold">What shapes your quote</h3>
          <ul className="mt-6 space-y-4">
            {factors.map((factor) => (
              <li key={factor} className="flex gap-3 text-muted-foreground">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                {factor}
              </li>
            ))}
          </ul>
          <QuoteButton size="xl" className="mt-8 w-full" />
        </div>
      </div>
    </Section>
  );
}
