import { Section, SectionHeading } from "@/components/site/section";
import { services } from "@/lib/services";

export function Services() {
  return (
    <Section id="services" className="bg-surface">
      <SectionHeading
        eyebrow="Services"
        title="What we can help you with"
        description="Choose a single service or combine several into one project."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <li
            key={service.title}
            className="reveal rounded-xl border bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-lg"
          >
            <span className="grid size-12 place-items-center rounded-lg bg-navy text-cyan">
              <service.icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg leading-snug font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
