import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { contactMethods } from "@/components/site/contact-details";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PageHeader } from "@/components/site/page-header";
import { getEnquiryProject, getServices, getSettings } from "@/lib/content.functions";
import { projectEnquiryMessage } from "@/lib/portfolio-search";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({
    service: z.string().optional().catch(undefined),
    project: z.string().optional().catch(undefined),
  }),
  loaderDeps: ({ search }) => ({ project: search.project ?? "" }),
  head: () =>
    pageHead("Contact", "Send an enquiry or request a quote from Baffah Labs and Solutions."),
  loader: async ({ deps }) => {
    const [services, settings, project] = await Promise.all([
      getServices(),
      getSettings(),
      deps.project ? getEnquiryProject({ data: { id: deps.project } }) : null,
    ]);
    return { services, settings, project };
  },
  component: ContactPage,
});

function ContactPage() {
  const { services, settings, project } = Route.useLoaderData();
  const { service } = Route.useSearch();
  const selected = services.find((item) => item.slug === service)?.title;
  const methods = contactMethods(settings);

  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Request a quote or ask a question"
        description="Tell us what you want to create or improve."
      />
      <div className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
          <EnquiryForm
            key={`${service ?? ""}:${project?.id ?? ""}`}
            services={services.map((item) => item.title)}
            defaultMessage={projectEnquiryMessage(project?.title ?? "")}
            {...(selected ? { defaultService: selected } : {})}
          />
          <aside>
            <h2 className="text-xl font-semibold">Contact details</h2>
            {methods.length ? (
              <ul className="mt-5 space-y-4">
                {methods.map((method) => (
                  <li key={method.label} className="flex gap-3">
                    <method.icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    {method.href ? (
                      <a
                        href={method.href}
                        {...(method.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="min-w-0 break-words hover:text-primary"
                      >
                        {method.label}
                      </a>
                    ) : (
                      <span className="min-w-0 break-words">{method.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Direct contact details have not been published yet. Please use the form to reach us.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
