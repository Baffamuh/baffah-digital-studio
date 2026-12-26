/** Company identity and navigation. Contact details live in the site_settings table. */
export const site = {
  name: "Baffah Labs and Solutions",
  tagline: "Innovate. Build. Transform.",
  description:
    "Baffah Labs and Solutions offers AI, software, data, cloud, web, e-commerce and mobile app services, plus training and consulting.",
};

export const navLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Products", to: "/products" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const moreLinks = [...navLinks, { label: "FAQ", to: "/faq" }] as const;

/** Head tags for a page. */
export function pageHead(name: string, description: string) {
  const title = `${name} | ${site.name}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
