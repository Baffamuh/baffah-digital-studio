import { createFileRoute, notFound } from "@tanstack/react-router";

import { CollectionManager } from "@/components/admin/collection-manager";
import { AdminError, AdminNotFound } from "@/components/admin/shared";
import { collections } from "@/lib/admin-collections";
import { adminDb, asText, type Row } from "@/lib/admin-db";
import { previewUrls } from "@/lib/admin-media";

export const Route = createFileRoute("/_authenticated/admin/$section")({
  loader: async ({ params }) => {
    const collection = collections[params.section];
    if (!collection) throw notFound();
    let query = adminDb().from(collection.table).select("*");
    for (const order of collection.order) {
      query = query.order(order.column, { ascending: order.ascending });
    }
    const { data, error } = await query.order("id").limit(500);
    if (error) throw new Error("Could not load this list.");
    const rows = data as Row[];
    const imageField = collection.fields.find((field) => field.kind === "image");
    const images = await previewUrls(
      imageField ? rows.map((row) => asText(row[imageField.name])).filter(Boolean) : [],
    );
    return { rows, images };
  },
  errorComponent: AdminError,
  notFoundComponent: AdminNotFound,
  component: SectionPage,
});

function SectionPage() {
  const { section } = Route.useParams();
  const { rows, images } = Route.useLoaderData();
  const collection = collections[section];
  if (!collection) return <AdminNotFound />;

  // The key resets any open form when moving between sections.
  return <CollectionManager key={section} collection={collection} rows={rows} images={images} />;
}
