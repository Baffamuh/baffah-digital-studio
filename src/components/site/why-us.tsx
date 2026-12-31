import { Layers, MonitorSmartphone, Target, TrendingUp } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/section";
import { useSiteText } from "@/components/site/use-site-text";

const reasons = [
  {
    icon: Target,
    title: "Built around your goals",
    key: "why_goals",
  },
  {
    icon: Layers,
    title: "One partner, many skills",
    key: "why_skills",
  },
  {
    icon: MonitorSmartphone,
    title: "Designed for every screen",
    key: "why_screens",
  },
  {
    icon: TrendingUp,
    title: "Room to grow",
    key: "why_grow",
  },
] as const;

export function WhyUs() {
  const text = useSiteText();

  return (
    <Section id="why-us">
      <SectionHeading eyebrow="Why choose us" title={text("why_title")} />
      <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {reasons.map((reason) => (
          <li key={reason.title} className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-5">
            <reason.icon className="size-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">{reason.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text(reason.key)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
