import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleQuestionMark } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getFaqs } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead("FAQ", "Common questions about services, pricing and how projects work with us."),
  loader: () => getFaqs(),
  component: FaqPage,
});

function FaqPage() {
  const faqs = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="FAQ" title="Frequently asked questions" />
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        {faqs.length ? (
          <Accordion type="single" collapsible>
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <EmptyState
            icon={CircleQuestionMark}
            title="No questions published yet"
            text="Send us your question and we will be glad to help."
          />
        )}
        <Button asChild size="xl" className="mt-10">
          <Link to="/contact">Ask another question</Link>
        </Button>
      </div>
    </main>
  );
}
