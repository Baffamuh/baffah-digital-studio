import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { AdminError, AdminHeading, ConfirmDelete, FormStatus } from "@/components/admin/shared";
import { adminDb } from "@/lib/admin-db";
import { BUCKET, IMAGE_FOLDERS, loadImageUsage, previewUrls } from "@/lib/admin-media";

export const Route = createFileRoute("/_authenticated/admin/images")({
  loader: async () => {
    const lists = await Promise.all(
      IMAGE_FOLDERS.map(async (folder) => {
        const { data, error } = await adminDb()
          .storage.from(BUCKET)
          .list(folder, { limit: 1000, sortBy: { column: "created_at", order: "desc" } });
        if (error) throw new Error("Could not load your pictures.");
        return data.filter((file) => file.id).map((file) => `${folder}/${file.name}`);
      }),
    );
    const paths = lists.flat();
    const [usage, urls] = await Promise.all([loadImageUsage(), previewUrls(paths)]);
    return paths.map((path) => ({ path, usedBy: usage[path] ?? "", url: urls[path] ?? "" }));
  },
  errorComponent: AdminError,
  component: Pictures,
});

function Pictures() {
  const pictures = Route.useLoaderData();
  const router = useRouter();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function remove(path: string) {
    setError("");
    setNotice("");
    try {
      // Check again: the picture may have been used since this list was loaded.
      if ((await loadImageUsage())[path]) throw new Error("This picture is now in use.");
      const result = await adminDb().storage.from(BUCKET).remove([path]);
      if (result.error || !result.data.length) throw new Error("The picture was not deleted.");
      setNotice("Picture deleted.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The picture was not deleted.");
    }
    await router.invalidate();
  }

  return (
    <div className="space-y-5">
      <AdminHeading
        title="Pictures"
        description="Every uploaded picture. Add or replace one from the item that uses it. Only unused pictures can be deleted."
      />
      <FormStatus error={error} notice={notice} />
      {pictures.length ? (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {pictures.map((picture) => (
            <li key={picture.path} className="overflow-hidden rounded-xl border bg-card">
              <img
                src={picture.url}
                alt={picture.usedBy || "Unused picture"}
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
              <div className="space-y-3 p-3">
                <p className="text-xs break-words text-muted-foreground">
                  {picture.usedBy || "Not used"}
                </p>
                {picture.usedBy ? null : (
                  <ConfirmDelete title="this picture" onConfirm={() => remove(picture.path)} />
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed bg-card p-6 text-sm text-muted-foreground">
          No pictures uploaded yet.
        </p>
      )}
    </div>
  );
}
