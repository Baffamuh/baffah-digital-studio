/**
 * Reads a website's own title, description and a screenshot of it through Microlink's free
 * service (no key, a few requests a day). It receives the website link and nothing else.
 */
export type WebsiteDetails = { title: string; description: string; screenshotUrl: string | null };

type Reply = {
  status?: string;
  data?: {
    title?: string | null;
    description?: string | null;
    screenshot?: { url?: string } | null;
  };
};

/** Keeps the website's wording, cut to what the dashboard form accepts. */
export function readWebsiteDetails(reply: Reply): WebsiteDetails | null {
  if (reply.status !== "success" || !reply.data) return null;
  const { title, description, screenshot } = reply.data;
  return {
    title: (title ?? "").trim().slice(0, 100),
    description: (description ?? "").trim().slice(0, 400),
    screenshotUrl: screenshot?.url ?? null,
  };
}

export async function fetchWebsiteDetails(url: string) {
  const query = new URLSearchParams({
    url,
    screenshot: "true",
    "screenshot.type": "jpeg",
    "viewport.width": "1280",
    "viewport.height": "720",
    "viewport.deviceScaleFactor": "1",
  });
  const response = await fetch(`https://api.microlink.io/?${query}`, {
    signal: AbortSignal.timeout(45_000),
  });
  if (response.status === 429) throw new Error("daily-limit");
  const details = readWebsiteDetails(await response.json());
  if (!details) throw new Error("unreadable");

  let screenshot: File | null = null;
  if (details.screenshotUrl) {
    const image = await fetch(details.screenshotUrl, { signal: AbortSignal.timeout(30_000) });
    if (image.ok) {
      screenshot = new File([await image.blob()], "screenshot.jpg", { type: "image/jpeg" });
    }
  }
  return { ...details, screenshot };
}
