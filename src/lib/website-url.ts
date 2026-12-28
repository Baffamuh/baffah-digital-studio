/** Turns what an administrator types into a safe web link, or null if it is not one. */
export function normalizeWebsiteUrl(input: string): string | null {
  const text = input.trim();
  if (!text) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    // A real website has a dot in its name and no sign-in details in the link.
    return url.hostname.includes(".") && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
