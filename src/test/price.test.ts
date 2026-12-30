import { describe, expect, it } from "vitest";

import { formatPrice } from "@/lib/price";

describe("project price", () => {
  it("shows a plain amount in Naira", () => {
    expect(formatPrice("150000")).toBe("₦150,000");
    expect(formatPrice("₦150,000")).toBe("₦150,000");
  });

  it("keeps other wording as typed, and no price stays empty", () => {
    expect(formatPrice("Negotiable")).toBe("Negotiable");
    expect(formatPrice("  ")).toBe("");
  });
});
