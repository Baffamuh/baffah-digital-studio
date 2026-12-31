import { describe, expect, it } from "vitest";

import { collections, formValues } from "@/lib/admin-collections";
import { imageProblem, imageSources, imageUsage } from "@/lib/admin-media";
import { normalizeWhatsapp, slugify } from "@/lib/admin-utils";
import { contentOverrides, contentText } from "@/lib/site-content";

describe("dashboard rules", () => {
  it("makes a readable web address from a title", () => {
    expect(slugify("Data & Analytics: 2026!")).toBe("data-and-analytics-2026");
  });

  it("turns a local WhatsApp number into one WhatsApp can open", () => {
    expect(normalizeWhatsapp("0814 812 9939")).toBe("2348148129939");
    expect(normalizeWhatsapp("")).toBe("");
    expect(normalizeWhatsapp("123")).toBeNull();
  });

  it("keeps a new entry hidden unless Published is ticked", () => {
    const form = new FormData();
    form.set("name", "Starter");
    form.set("price_label", "150000");
    form.set("features", "One\n\n Two ");
    const result = formValues(collections["pricing"]?.fields ?? [], form);
    expect(result).toEqual({
      values: {
        published: false,
        name: "Starter",
        price_label: "₦150,000",
        description: "",
        features: ["One", "Two"],
        sort_order: 0,
      },
    });
  });

  it("refuses an entry with a required box left empty", () => {
    expect(formValues(collections["faqs"]?.fields ?? [], new FormData())).toHaveProperty("error");
  });

  it("accepts only pictures under 5 MB", () => {
    expect(imageProblem({ type: "image/png", size: 1000 })).toBeNull();
    expect(imageProblem({ type: "image/svg+xml", size: 1000 })).not.toBeNull();
    expect(imageProblem({ type: "image/png", size: 6 * 1024 * 1024 })).not.toBeNull();
  });

  it("marks a picture as in use so it cannot be deleted", () => {
    const results = imageSources.map((source) =>
      source.table === "products" ? [{ id: "1", image_path: "products/a.png", name: "App" }] : [],
    );
    expect(imageUsage(results)).toEqual({ "products/a.png": "Product: App" });
  });

  it("shows the original wording when a text box is left empty", () => {
    expect(contentText({}, "cta_title")).toBe("Have a project in mind?");
    expect(contentOverrides({ cta_title: "  ", hero_text: "New words" })).toEqual({
      hero_text: "New words",
    });
  });
});
