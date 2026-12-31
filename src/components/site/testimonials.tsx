import { Section, SectionHeading } from "@/components/site/section";

export type Testimonial = {
  id: string;
  name: string;
  detail: string;
  quote: string;
  image: string | null;
};

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <Section id="testimonials" className="bg-surface">
      <SectionHeading eyebrow="Testimonials" title="What our clients say" />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="rounded-xl border bg-card p-6">
            <blockquote className="leading-relaxed break-words whitespace-pre-line">
              “{item.quote}”
            </blockquote>
            <div className="mt-5 flex items-center gap-3">
              {item.image ? (
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="size-12 shrink-0 rounded-full object-cover"
                />
              ) : null}
              <p className="min-w-0 text-sm break-words">
                <span className="block font-semibold">{item.name}</span>
                <span className="text-muted-foreground">{item.detail}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
