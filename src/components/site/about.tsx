import { Section, SectionHeading } from "@/components/site/section";
import { useSiteText } from "@/components/site/use-site-text";

const pillars = [
  { word: "Innovate", key: "about_innovate" },
  { word: "Build", key: "about_build" },
  { word: "Transform", key: "about_transform" },
] as const;

export function About() {
  const text = useSiteText();

  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          eyebrow="About us"
          title={text("about_title")}
          description={text("about_description")}
        />
        <ul className="reveal divide-y border-y">
          {pillars.map((pillar) => (
            <li key={pillar.word} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <h3 className="text-xl font-bold text-primary">{pillar.word}</h3>
              <p className="leading-relaxed text-muted-foreground">{text(pillar.key)}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
