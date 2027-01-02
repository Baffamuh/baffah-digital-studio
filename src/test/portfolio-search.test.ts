import { describe, expect, it } from "vitest";
import { portfolioSearchFilter, projectEnquiryMessage } from "@/lib/portfolio-search";

describe("portfolio discovery", () => {
  it("searches both project names and descriptions", () => {
    expect(portfolioSearchFilter("TelaPro")).toBe(
      'title.ilike."%TelaPro%",summary.ilike."%TelaPro%"',
    );
  });
  it("does not add a filter for empty search", () => {
    expect(portfolioSearchFilter("  ")).toBeNull();
  });
  it("keeps filter syntax inside a quoted value", () => {
    expect(portfolioSearchFilter('x",for_sale.eq.true')).toBe(
      'title.ilike."%x ,for_sale.eq.true%",summary.ilike."%x ,for_sale.eq.true%"',
    );
  });
  it("includes the selected project name in the enquiry message", () => {
    expect(projectEnquiryMessage("TelaPro")).toBe(
      "I'm interested in TelaPro. Please share more details.",
    );
    expect(projectEnquiryMessage("")).toBe("");
  });
});
