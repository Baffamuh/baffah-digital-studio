/** Public wording an administrator can change. An empty value keeps the original text. */
export const contentFields = [
  {
    group: "Home page",
    key: "hero_text",
    label: "Opening paragraph",
    fallback:
      "Technology solutions for organisations ready to move forward, from AI and custom software to websites, online stores and mobile apps.",
  },
  {
    group: "About",
    key: "about_title",
    label: "Heading",
    fallback: "Turning ideas into useful technology",
  },
  {
    group: "About",
    key: "about_description",
    label: "Company introduction",
    fallback:
      "Baffah Labs and Solutions is a technology company working across AI, software, data, cloud, web, e-commerce and mobile, with training and consulting to support the people who use it.",
  },
  {
    group: "About",
    key: "about_innovate",
    label: "Innovate",
    fallback:
      "Look for better ways to solve real problems, using the right technology for each one.",
  },
  {
    group: "About",
    key: "about_build",
    label: "Build",
    fallback: "Turn ideas into working websites, applications and systems that people can use.",
  },
  {
    group: "About",
    key: "about_transform",
    label: "Transform",
    fallback: "Help organisations change how they work through digital tools, data and training.",
  },
  {
    group: "Services",
    key: "services_title",
    label: "Heading",
    fallback: "What we can help you with",
  },
  {
    group: "Services",
    key: "services_description",
    label: "Short introduction",
    fallback: "Choose a single service or combine several into one project.",
  },
  {
    group: "Why choose us",
    key: "why_title",
    label: "Heading",
    fallback: "An approach that puts your needs first",
  },
  {
    group: "Why choose us",
    key: "why_goals",
    label: "Built around your goals",
    fallback: "Work starts with the problem you need solved, then the technology is chosen to fit.",
  },
  {
    group: "Why choose us",
    key: "why_skills",
    label: "One partner, many skills",
    fallback: "Design, development, data, cloud and training are all available under one roof.",
  },
  {
    group: "Why choose us",
    key: "why_screens",
    label: "Designed for every screen",
    fallback: "Phone, tablet and desktop experiences are considered from the first draft.",
  },
  {
    group: "Why choose us",
    key: "why_grow",
    label: "Room to grow",
    fallback: "Solutions are planned in stages so new features can be added without starting over.",
  },
  {
    group: "How we work",
    key: "process_title",
    label: "Heading",
    fallback: "Four steps from idea to launch",
  },
  {
    group: "How we work",
    key: "process_discover",
    label: "Discover",
    fallback:
      "We discuss your goals, users and requirements, and agree on what the project covers.",
  },
  {
    group: "How we work",
    key: "process_design",
    label: "Design",
    fallback: "The structure and look of the solution are planned and shared for your feedback.",
  },
  {
    group: "How we work",
    key: "process_build",
    label: "Build",
    fallback: "The solution is developed and tested, with room to review progress along the way.",
  },
  {
    group: "How we work",
    key: "process_launch",
    label: "Launch",
    fallback:
      "The finished work goes live and is handed over with the guidance you need to use it.",
  },
  {
    group: "Pricing",
    key: "pricing_title",
    label: "Heading",
    fallback: "A quote that fits your project",
  },
  {
    group: "Pricing",
    key: "pricing_description",
    label: "Short introduction",
    fallback:
      "Every project is different, so pricing is based on what you actually need rather than a fixed package.",
  },
  {
    group: "Contact box",
    key: "cta_title",
    label: "Heading",
    fallback: "Have a project in mind?",
  },
  {
    group: "Contact box",
    key: "cta_text",
    label: "Short introduction",
    fallback: "Tell us what you want to create or improve, and let us talk about the next step.",
  },
] as const;

export type ContentKey = (typeof contentFields)[number]["key"];
export type SiteContent = Record<string, string>;

export function contentText(content: SiteContent, key: ContentKey): string {
  return content[key]?.trim() || (contentFields.find((field) => field.key === key)?.fallback ?? "");
}

/** Keeps only known fields that hold wording different from the original. */
export function contentOverrides(values: unknown): SiteContent {
  const source = (values && typeof values === "object" ? values : {}) as Record<string, unknown>;
  const result: SiteContent = {};
  for (const field of contentFields) {
    const value = source[field.key];
    if (typeof value === "string" && value.trim() && value.trim() !== field.fallback) {
      result[field.key] = value.trim();
    }
  }
  return result;
}
