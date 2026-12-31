import { contactMethods, type ContactSettings } from "@/components/site/contact-details";
import { QuoteButton } from "@/components/site/quote-button";
import { useSiteText } from "@/components/site/use-site-text";
import { Button } from "@/components/ui/button";

export function ContactCta({ settings }: { settings: ContactSettings }) {
  const text = useSiteText();

  return (
    <section id="contact" className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {text("cta_title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">{text("cta_text")}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <QuoteButton variant="cyan" size="xl" />
            {contactMethods(settings).map((method) =>
              method.href ? (
                <Button key={method.label} asChild variant="outlineNavy" size="xl">
                  <a
                    href={method.href}
                    {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <method.icon />
                    {method.label}
                  </a>
                </Button>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
