import { Section, SectionHeading } from "@/components/site/section";
import { useSiteText } from "@/components/site/use-site-text";

const steps = [
  { title: "Discover", key: "process_discover" },
  { title: "Design", key: "process_design" },
  { title: "Build", key: "process_build" },
  { title: "Launch", key: "process_launch" },
] as const;

export function Process() {
  const text = useSiteText();

  return (
    <Section id="process" className="bg-navy text-navy-foreground">
      <SectionHeading inverted eyebrow="How we work" title={text("process_title")} />
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="reveal border-t border-cyan/30 pt-6">
            <span className="font-display text-4xl font-bold text-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">{text(step.key)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
