import { Section, SectionHeading } from "@/components/site/section";

const pillars = [
  {
    word: "Innovate",
    text: "Look for better ways to solve real problems, using the right technology for each one.",
  },
  {
    word: "Build",
    text: "Turn ideas into working websites, applications and systems that people can use.",
  },
  {
    word: "Transform",
    text: "Help organisations change how they work through digital tools, data and training.",
  },
];

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          eyebrow="About us"
          title="Turning ideas into useful technology"
          description="Baffah Labs and Solutions is a technology company working across AI, software, data, cloud, web, e-commerce and mobile, with training and consulting to support the people who use it."
        />
        <ul className="reveal divide-y border-y">
          {pillars.map((pillar) => (
            <li key={pillar.word} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <h3 className="text-xl font-bold text-primary">{pillar.word}</h3>
              <p className="leading-relaxed text-muted-foreground">{pillar.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
