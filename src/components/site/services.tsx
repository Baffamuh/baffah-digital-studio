import { Section, SectionHeading } from "@/components/site/section";
import { ServiceCards, type ServiceItem } from "@/components/site/service-cards";

export function Services({ services }: { services: ServiceItem[] }) {
  return (
    <Section id="services" className="bg-surface">
      <SectionHeading
        eyebrow="Services"
        title="What we can help you with"
        description="Choose a single service or combine several into one project."
      />
      <div className="mt-12">
        <ServiceCards services={services} />
      </div>
    </Section>
  );
}
