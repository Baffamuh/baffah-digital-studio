import { PageHeader } from "@/components/site/page-header";

export type LegalContent = {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
  updatedAt: string;
};

export function LegalPage({ page }: { page: LegalContent }) {
  return (
    <main>
      <PageHeader eyebrow="Legal" title={page.title} description={page.intro} />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm text-muted-foreground">
          Last updated{" "}
          {new Date(page.updatedAt).toLocaleDateString("en-GB", {
            dateStyle: "long",
            timeZone: "UTC",
          })}
        </p>
        {page.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line text-muted-foreground">
              {section.body}
            </p>
          </section>
        ))}
      </article>
    </main>
  );
}
