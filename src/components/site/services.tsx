import { Section, SectionHeading } from "@/components/site/section";
import { ServiceCards, type ServiceItem } from "@/components/site/service-cards";
import { useSiteText } from "@/components/site/use-site-text";

export function Services({ services }: { services: ServiceItem[] }) {
  const text = useSiteText();

  return (
    <Section id="services" className="bg-surface">
      <SectionHeading
        eyebrow="Services"
        title={text("services_title")}
        description={text("services_description")}
      />
      <div className="mt-12">
        <ServiceCards services={services} />
      </div>
    </Section>
  );
}
