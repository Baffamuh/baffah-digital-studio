import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

// Both values are public. The import.meta.env fallback is baked in at build time, so hosts
// such as Vercel work without configuring server environment variables.
function config() {
  const publicUrl: string = import.meta.env["VITE_SUPABASE_URL"];
  return {
    publicUrl,
    url: process.env["SUPABASE_URL"] || publicUrl,
    key: (process.env["SUPABASE_PUBLISHABLE_KEY"] ||
      import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]) as string,
  };
}

/** Anonymous visitor client: row level security decides what it can see or add. */
export function publicClient() {
  const { url, key } = config();
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

/** Temporary link (one day) to an image in the private site-media bucket, or null. */
export async function imageUrl(path: string | null): Promise<string | null> {
  if (!path) return null;
  const { url, publicUrl } = config();
  const { data } = await publicClient()
    .storage.from("site-media")
    .createSignedUrl(path, 60 * 60 * 24);
  return data ? data.signedUrl.replace(url, publicUrl) : null;
}

export function unwrap<T>(result: { data: T; error: { message: string } | null }): T {
  if (result.error) {
    console.error("Content query failed:", result.error.message);
    throw new Error("Content could not be loaded.");
  }
  return result.data;
}
