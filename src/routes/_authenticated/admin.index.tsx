import { createFileRoute, Link } from "@tanstack/react-router";

import { AdminError, AdminHeading } from "@/components/admin/shared";
import { collections } from "@/lib/admin-collections";
import { adminDb, asText, type Row } from "@/lib/admin-db";

async function count(table: string, filter?: { column: string; value: string | boolean }) {
  let query = adminDb().from(table).select("*", { count: "exact", head: true });
  if (filter) query = query.eq(filter.column, filter.value);
  const { count: total, error } = await query;
  if (error) throw new Error("Could not load the overview.");
  return total ?? 0;
}

export const Route = createFileRoute("/_authenticated/admin/")({
  loader: async () => {
    const tables = [
      { key: "portfolio", label: "Portfolio projects", table: "projects" },
      ...Object.entries(collections).map(([key, item]) => ({
        key,
        label: item.title,
        table: item.table,
      })),
    ];
    const content = await Promise.all(
      tables.map(async (item) => ({
        ...item,
        total: await count(item.table),
        published: await count(item.table, { column: "published", value: true }),
      })),
    );
    const [enquiries, unread, recent] = await Promise.all([
      count("enquiries"),
      count("enquiries", { column: "status", value: "new" }),
      adminDb()
        .from("enquiries")
        .select("id, name, service, created_at, status")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);
    if (recent.error) throw new Error("Could not load recent enquiries.");
    return { content, enquiries, unread, recent: recent.data as unknown as Row[] };
  },
  errorComponent: AdminError,
  component: Overview,
});

const cardClass = "block h-full rounded-xl border bg-card p-5 hover:border-primary";

function Card({ label, total, note }: { label: string; total: number; note: string }) {
  return (
    <>
      <span className="block text-sm text-muted-foreground">{label}</span>
      <span className="mt-2 block font-display text-3xl font-bold">{total}</span>
      <span className="mt-1 block text-xs text-muted-foreground">{note}</span>
    </>
  );
}

function Overview() {
  const { content, enquiries, unread, recent } = Route.useLoaderData();

  return (
    <div className="space-y-8">
      <AdminHeading title="Overview" description="Live numbers from your website." />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <li>
          <Link to="/admin/enquiries" className={cardClass}>
            <Card label="Enquiries" total={enquiries} note={`${unread} new`} />
          </Link>
        </li>
        {content.map((item) => {
          const card = (
            <Card label={item.label} total={item.total} note={`${item.published} published`} />
          );
          return (
            <li key={item.key}>
              {item.key === "portfolio" ? (
                <Link to="/admin/portfolio" className={cardClass}>
                  {card}
                </Link>
              ) : (
                <Link to="/admin/$section" params={{ section: item.key }} className={cardClass}>
                  {card}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <section>
        <h3 className="text-lg font-semibold">Recent enquiries</h3>
        {recent.length ? (
          <ul className="mt-3 divide-y rounded-xl border bg-card">
            {recent.map((item) => (
              <li key={item.id} className="flex flex-wrap justify-between gap-2 px-5 py-3 text-sm">
                <span className="min-w-0 break-words">
                  <strong>{asText(item["name"])}</strong>
                  {asText(item["service"]) ? ` · ${asText(item["service"])}` : ""}
                  {item["status"] === "new" ? " · New" : ""}
                </span>
                <time className="text-muted-foreground">
                  {new Date(asText(item["created_at"])).toLocaleDateString("en-GB")}
                </time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed bg-card p-5 text-sm text-muted-foreground">
            No enquiries yet.
          </p>
        )}
      </section>
    </div>
  );
}
