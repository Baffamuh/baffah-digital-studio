import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  name: "Test Person",
  email: "person@example.com",
  phone: "",
  service: "Web Design",
  message: "I would like a new website.",
  trap: "",
};

describe("enquiry rules", () => {
  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a bad email, a missing name or an oversized message", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});
