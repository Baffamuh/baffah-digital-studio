import { describe, expect, it } from "vitest";

import { normalizeWebsiteUrl } from "@/lib/website-url";

describe("website link rules", () => {
  it("accepts a website typed with or without https", () => {
    expect(normalizeWebsiteUrl("www.example.com")).toBe("https://www.example.com/");
    expect(normalizeWebsiteUrl(" https://example.com/shop ")).toBe("https://example.com/shop");
  });

  it("rejects anything that is not a website link", () => {
    expect(normalizeWebsiteUrl("")).toBeNull();
    expect(normalizeWebsiteUrl("my website")).toBeNull();
    expect(normalizeWebsiteUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeWebsiteUrl("someone@example.com")).toBeNull();
  });
});
