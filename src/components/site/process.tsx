import { Section, SectionHeading } from "@/components/site/section";

const steps = [
  {
    title: "Discover",
    text: "We discuss your goals, users and requirements, and agree on what the project covers.",
  },
  {
    title: "Design",
    text: "The structure and look of the solution are planned and shared for your feedback.",
  },
  {
    title: "Build",
    text: "The solution is developed and tested, with room to review progress along the way.",
  },
  {
    title: "Launch",
    text: "The finished work goes live and is handed over with the guidance you need to use it.",
  },
];

export function Process() {
  return (
    <Section id="process" className="bg-navy text-navy-foreground">
      <SectionHeading inverted eyebrow="How we work" title="Four steps from idea to launch" />
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="reveal border-t border-cyan/30 pt-6">
            <span className="font-display text-4xl font-bold text-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
