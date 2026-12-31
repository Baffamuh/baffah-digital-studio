/** A readable web address part made from a title. */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

/**
 * WhatsApp links need the country code and digits only. A Nigerian number typed as 080... gets
 * 234. Returns "" for an empty box and null for something that is not a phone number.
 */
export function normalizeWhatsapp(input: string): string | null {
  if (!input.trim()) return "";
  let digits = input.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = `234${digits.slice(1)}`;
  return digits.length >= 10 && digits.length <= 15 && !digits.startsWith("0") ? digits : null;
}

/** Search across an enquiry's text, or null when there is nothing to search for. */
export function enquirySearchFilter(query: string): string | null {
  const term = query
    .replace(/["\\*]/g, " ")
    .trim()
    .slice(0, 100);
  if (!term) return null;
  return ["name", "email", "phone", "service", "message"]
    .map((column) => `${column}.ilike."%${term}%"`)
    .join(",");
}
