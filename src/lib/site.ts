/**
 * Single source for company details. Add real contact details here and every
 * "Request a Quote" button and contact block picks them up.
 */
export const site = {
  name: "Baffah Labs and Solutions",
  tagline: "Innovate. Build. Transform.",
  description:
    "Baffah Labs and Solutions offers AI, software, data, cloud, web, e-commerce and mobile app services, plus training and consulting.",
  contact: {
    email: "",
    /** Display format, e.g. "+234 800 000 0000". */
    phone: "",
    /** Digits only with country code, e.g. "2348000000000". */
    whatsapp: "",
  },
};

export const navLinks = [
  { label: "About", hash: "about" },
  { label: "Services", hash: "services" },
  { label: "Why Us", hash: "why-us" },
  { label: "Projects", hash: "projects" },
  { label: "Process", hash: "process" },
  { label: "Pricing", hash: "pricing" },
  { label: "Contact", hash: "contact" },
];

const quoteMessage = `Hello ${site.name}, I would like to request a quote.`;

/** Direct quote link, or null while no WhatsApp number or email has been published. */
export function quoteHref(): string | null {
  const { whatsapp, email } = site.contact;
  if (whatsapp) return `https://wa.me/${whatsapp}?text=${encodeURIComponent(quoteMessage)}`;
  if (email) return `mailto:${email}?subject=${encodeURIComponent("Quote request")}`;
  return null;
}
