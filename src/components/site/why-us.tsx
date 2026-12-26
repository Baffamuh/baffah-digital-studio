import { Layers, MonitorSmartphone, Target, TrendingUp } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/section";

const reasons = [
  {
    icon: Target,
    title: "Built around your goals",
    text: "Work starts with the problem you need solved, then the technology is chosen to fit.",
  },
  {
    icon: Layers,
    title: "One partner, many skills",
    text: "Design, development, data, cloud and training are all available under one roof.",
  },
  {
    icon: MonitorSmartphone,
    title: "Designed for every screen",
    text: "Phone, tablet and desktop experiences are considered from the first draft.",
  },
  {
    icon: TrendingUp,
    title: "Room to grow",
    text: "Solutions are planned in stages so new features can be added without starting over.",
  },
];

export function WhyUs() {
  return (
    <Section id="why-us">
      <SectionHeading eyebrow="Why choose us" title="An approach that puts your needs first" />
      <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {reasons.map((reason) => (
          <li key={reason.title} className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-5">
            <reason.icon className="size-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">{reason.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{reason.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
