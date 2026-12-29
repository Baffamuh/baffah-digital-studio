import { describe, expect, it } from "vitest";

import { readWebsiteDetails } from "@/lib/website-details";

describe("details taken from a project's website", () => {
  it("uses the website's own wording and screenshot", () => {
    expect(
      readWebsiteDetails({
        status: "success",
        data: {
          title: "G10 City Project",
          description: "Plots and houses in Azare.",
          screenshot: { url: "https://example.com/shot.jpg" },
        },
      }),
    ).toEqual({
      title: "G10 City Project",
      description: "Plots and houses in Azare.",
      screenshotUrl: "https://example.com/shot.jpg",
    });
  });

  it("leaves the description empty rather than inventing one", () => {
    expect(readWebsiteDetails({ status: "success", data: { description: null } })).toEqual({
      title: "",
      description: "",
      screenshotUrl: null,
    });
  });
});
