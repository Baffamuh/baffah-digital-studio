import { asText } from "@/lib/admin-db";
import { formatPrice } from "@/lib/price";
import { normalizeWebsiteUrl } from "@/lib/website-url";

export type Field = {
  name: string;
  label: string;
  kind: "text" | "textarea" | "lines" | "number" | "url" | "price" | "date" | "icon" | "image";
  required?: boolean;
  max?: number;
  rows?: number;
  hint?: string;
};

export type Collection = {
  table: string;
  title: string;
  noun: string;
  description: string;
  publicPath: "/services" | "/products" | "/pricing" | "/blog" | "/faq" | "/about";
  /** Column shown as the name of each entry. */
  titleColumn: string;
  order: { column: string; ascending: boolean }[];
  fields: Field[];
  /** New entries get a web address made from their name. */
  slug?: boolean;
  imageFolder?: string;
};

const sortOrder: Field = {
  name: "sort_order",
  label: "Position",
  kind: "number",
  hint: "Lower numbers are shown first.",
};
const bySortOrder = [{ column: "sort_order", ascending: true }];

export const collections: Record<string, Collection> = {
  services: {
    table: "services",
    title: "Services",
    noun: "service",
    description: "Shown on the home page, Services page, footer and enquiry form.",
    publicPath: "/services",
    titleColumn: "title",
    order: bySortOrder,
    slug: true,
    fields: [
      { name: "title", label: "Service name", kind: "text", required: true, max: 80 },
      { name: "description", label: "Description", kind: "textarea", required: true, max: 300 },
      { name: "icon", label: "Icon", kind: "icon" },
      sortOrder,
    ],
  },
  products: {
    table: "products",
    title: "Products",
    noun: "product",
    description: "Shown on the Products page.",
    publicPath: "/products",
    titleColumn: "name",
    order: bySortOrder,
    imageFolder: "products",
    fields: [
      { name: "name", label: "Product name", kind: "text", required: true, max: 100 },
      { name: "summary", label: "Short description", kind: "textarea", max: 400 },
      { name: "url", label: "Website link (optional)", kind: "url", max: 500 },
      { name: "image_path", label: "Picture", kind: "image" },
      sortOrder,
    ],
  },
  pricing: {
    table: "pricing_plans",
    title: "Pricing packages",
    noun: "package",
    description: "Shown on the Pricing page.",
    publicPath: "/pricing",
    titleColumn: "name",
    order: bySortOrder,
    fields: [
      { name: "name", label: "Package name", kind: "text", required: true, max: 80 },
      {
        name: "price_label",
        label: "Price",
        kind: "price",
        max: 50,
        hint: "A number is shown in Naira. Words such as Negotiable also work.",
      },
      { name: "description", label: "Short description", kind: "textarea", max: 300 },
      { name: "features", label: "What is included", kind: "lines", hint: "One item per line." },
      sortOrder,
    ],
  },
  blog: {
    table: "blog_posts",
    title: "Blog posts",
    noun: "article",
    description: "Save as a draft, then publish when it is ready.",
    publicPath: "/blog",
    titleColumn: "title",
    order: [{ column: "published_at", ascending: false }],
    slug: true,
    imageFolder: "blog",
    fields: [
      { name: "title", label: "Title", kind: "text", required: true, max: 150 },
      { name: "published_at", label: "Article date", kind: "date", required: true },
      { name: "excerpt", label: "Short summary", kind: "textarea", max: 300 },
      { name: "body", label: "Article text", kind: "textarea", required: true, rows: 14 },
      { name: "cover_image_path", label: "Cover picture", kind: "image" },
    ],
  },
  faqs: {
    table: "faqs",
    title: "FAQs",
    noun: "question",
    description: "Shown on the FAQ page.",
    publicPath: "/faq",
    titleColumn: "question",
    order: bySortOrder,
    fields: [
      { name: "question", label: "Question", kind: "text", required: true, max: 200 },
      { name: "answer", label: "Answer", kind: "textarea", required: true, max: 2000, rows: 5 },
      sortOrder,
    ],
  },
  team: {
    table: "team_members",
    title: "Team members",
    noun: "team member",
    description: "Published members appear on the About page. Add only real people who agreed.",
    publicPath: "/about",
    titleColumn: "name",
    order: bySortOrder,
    imageFolder: "team",
    fields: [
      { name: "name", label: "Name", kind: "text", required: true, max: 100 },
      { name: "role_title", label: "Job title", kind: "text", max: 100 },
      { name: "bio", label: "Short biography", kind: "textarea", max: 600 },
      { name: "image_path", label: "Photo", kind: "image" },
      sortOrder,
    ],
  },
  testimonials: {
    table: "testimonials",
    title: "Testimonials",
    noun: "testimonial",
    description:
      "Published testimonials appear on the About page. Add only real words from clients who agreed.",
    publicPath: "/about",
    titleColumn: "author_name",
    order: bySortOrder,
    imageFolder: "testimonials",
    fields: [
      { name: "author_name", label: "Client name", kind: "text", required: true, max: 100 },
      { name: "author_detail", label: "Business or job title", kind: "text", max: 150 },
      { name: "quote", label: "What they said", kind: "textarea", required: true, max: 1000 },
      { name: "image_path", label: "Photo or logo", kind: "image" },
      sortOrder,
    ],
  },
};

type FormResult = { values: Record<string, unknown> } | { error: string };

/** Turns a submitted form into database values. Pictures are handled separately. */
export function formValues(fields: Field[], form: FormData): FormResult {
  const values: Record<string, unknown> = { published: form.get("published") === "on" };
  for (const field of fields) {
    if (field.kind === "image") continue;
    const text = asText(form.get(field.name)).trim();
    if (field.required && !text) return { error: `Fill in "${field.label}".` };
    if (field.kind === "lines") {
      values[field.name] = text
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    } else if (field.kind === "number") {
      values[field.name] = Number.parseInt(text, 10) || 0;
    } else if (field.kind === "url") {
      const url = text ? normalizeWebsiteUrl(text) : null;
      if (text && !url) return { error: "Enter a valid website link, such as www.example.com." };
      values[field.name] = url;
    } else if (field.kind === "price") {
      values[field.name] = formatPrice(text);
    } else if (field.kind === "date") {
      values[field.name] = `${text}T12:00:00.000Z`;
    } else {
      values[field.name] = text;
    }
  }
  return { values };
}
