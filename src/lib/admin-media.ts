import { adminDb, asText, type Row } from "@/lib/admin-db";

export const BUCKET = "site-media";
export const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
};
export const IMAGE_FOLDERS = ["projects", "products", "blog", "team", "testimonials"];

export function imageProblem(file: { type: string; size: number }): string | null {
  if (!IMAGE_TYPES[file.type] || file.size > 5 * 1024 * 1024) {
    return "The picture must be a PNG, JPG, WebP or AVIF file under 5 MB.";
  }
  return null;
}

export async function uploadImage(folder: string, file: File): Promise<string> {
  const path = `${folder}/${crypto.randomUUID()}.${IMAGE_TYPES[file.type]}`;
  const { error } = await adminDb().storage.from(BUCKET).upload(path, file);
  if (error) throw new Error("The picture could not be uploaded. Please try again.");
  return path;
}

export async function removeImage(path: string) {
  await adminDb().storage.from(BUCKET).remove([path]);
}

/** Temporary links so an administrator can see pictures, including unpublished ones. */
export async function previewUrls(paths: string[]): Promise<Record<string, string>> {
  if (!paths.length) return {};
  const { data } = await adminDb().storage.from(BUCKET).createSignedUrls(paths, 3600);
  const urls: Record<string, string> = {};
  for (const item of data ?? []) {
    if (item.path && item.signedUrl) urls[item.path] = item.signedUrl;
  }
  return urls;
}

/** Every place a stored picture can be used. */
export const imageSources = [
  { table: "projects", column: "image_path", name: "title", label: "Portfolio" },
  { table: "products", column: "image_path", name: "name", label: "Product" },
  { table: "blog_posts", column: "cover_image_path", name: "title", label: "Blog" },
  { table: "team_members", column: "image_path", name: "name", label: "Team" },
  { table: "testimonials", column: "image_path", name: "author_name", label: "Testimonial" },
];

/** Which pictures are in use, and by what. A picture that appears here must not be deleted. */
export function imageUsage(results: Row[][]): Record<string, string> {
  const usage: Record<string, string> = {};
  results.forEach((rows, index) => {
    const source = imageSources[index];
    if (!source) return;
    for (const row of rows) {
      const path = asText(row[source.column]);
      if (path) usage[path] = `${source.label}: ${asText(row[source.name])}`;
    }
  });
  return usage;
}

export async function loadImageUsage(): Promise<Record<string, string>> {
  const results = await Promise.all(
    imageSources.map(async (source) => {
      const { data, error } = await adminDb()
        .from(source.table)
        .select(`id, ${source.column}, ${source.name}`)
        .not(source.column, "is", null)
        .limit(1000);
      // Never treat a failed check as "not used": that could delete a picture that is showing.
      if (error) throw new Error("Could not check where pictures are used.");
      return data as unknown as Row[];
    }),
  );
  return imageUsage(results);
}
