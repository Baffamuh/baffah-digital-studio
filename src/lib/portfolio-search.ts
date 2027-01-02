/** Quoted search values cannot introduce extra Data API filter expressions. */
export function portfolioSearchFilter(query: string): string | null {
  const term = query
    .replace(/["\\*%_]/g, " ")
    .trim()
    .slice(0, 100);
  if (!term) return null;
  return ["title", "summary"].map((column) => `${column}.ilike."%${term}%"`).join(",");
}

export function projectEnquiryMessage(title: string): string {
  return title ? `I'm interested in ${title}. Please share more details.` : "";
}
