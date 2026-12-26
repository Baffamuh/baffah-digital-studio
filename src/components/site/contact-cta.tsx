import { Mail, MessageCircle, Phone } from "lucide-react";

import { QuoteButton } from "@/components/site/quote-button";
import { Button } from "@/components/ui/button";
import { quoteHref, site } from "@/lib/site";

export function ContactCta() {
  const { email, phone, whatsapp } = site.contact;
  const hasContact = Boolean(email || phone || whatsapp);

  return (
    <section id="contact" className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">
            Tell us what you want to create or improve, and let us talk about the next step.
          </p>

          {hasContact ? (
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              {quoteHref() ? <QuoteButton variant="cyan" size="xl" /> : null}
              {whatsapp ? (
                <Button asChild variant="outlineNavy" size="xl">
                  <a href={`https://wa.me/${whatsapp}`}>
                    <MessageCircle />
                    WhatsApp
                  </a>
                </Button>
              ) : null}
              {phone ? (
                <Button asChild variant="outlineNavy" size="xl">
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>
                    <Phone />
                    {phone}
                  </a>
                </Button>
              ) : null}
              {email ? (
                <Button asChild variant="outlineNavy" size="xl">
                  <a href={`mailto:${email}`}>
                    <Mail />
                    {email}
                  </a>
                </Button>
              ) : null}
            </div>
          ) : (
            <p className="mx-auto mt-9 max-w-md rounded-xl border border-dashed border-primary-foreground/50 bg-navy/25 px-5 py-4 text-sm leading-relaxed">
              Our contact details will be published here soon. Please check back to request a quote.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
