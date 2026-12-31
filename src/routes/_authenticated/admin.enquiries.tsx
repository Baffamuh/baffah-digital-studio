import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { AdminError, AdminHeading, ConfirmDelete, FormStatus } from "@/components/admin/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { enquirySearchFilter } from "@/lib/admin-utils";

const PAGE_SIZE = 20;

export const Route = createFileRoute("/_authenticated/admin/enquiries")({
  validateSearch: z.object({
    status: z.string().optional().catch(undefined),
    q: z.string().optional().catch(undefined),
    page: z.number().optional().catch(undefined),
  }),
  loaderDeps: ({ search }) => ({ status: search.status, q: search.q, page: search.page }),
  loader: async ({ deps }) => {
    const page = Math.max(1, Math.floor(deps.page ?? 1));
    let query = supabase
      .from("enquiries")
      .select("id, name, email, phone, service, message, status, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .order("id");
    if (deps.status === "new" || deps.status === "read") query = query.eq("status", deps.status);
    const filter = enquirySearchFilter(deps.q ?? "");
    if (filter) query = query.or(filter);
    const result = await query.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
    // A page past the end (for example after deleting) is simply empty.
    if (result.error && result.error.code !== "PGRST103") {
      throw new Error("Could not load enquiries.");
    }
    return { enquiries: result.data ?? [], total: result.count ?? 0, page };
  },
  errorComponent: AdminError,
  component: Enquiries,
});

const filters = [
  { label: "All", status: undefined },
  { label: "New", status: "new" },
  { label: "Read", status: "read" },
];

function Enquiries() {
  const { enquiries, total, page } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const router = useRouter();
  const [error, setError] = useState("");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q")).trim();
    void navigate({ search: (prev) => ({ ...prev, q: q || undefined, page: undefined }) });
  }

  async function setStatus(id: string, status: "new" | "read") {
    setError("");
    const result = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id)
      .select("id")
      .single();
    if (result.error) return setError("The enquiry could not be changed.");
    await router.invalidate();
  }

  async function remove(id: string) {
    setError("");
    const result = await supabase.from("enquiries").delete().eq("id", id).select("id").single();
    if (result.error) return setError("The enquiry could not be deleted.");
    await router.invalidate();
  }

  return (
    <div className="space-y-5">
      <AdminHeading title="Enquiries" description="Private messages sent from your contact page." />
      <form onSubmit={submitSearch} className="flex gap-2">
        <Input
          key={search.q ?? ""}
          name="q"
          type="search"
          aria-label="Search enquiries"
          placeholder="Search name, email or message"
          defaultValue={search.q ?? ""}
        />
        <Button type="submit">Search</Button>
      </form>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter.label}
            asChild
            size="sm"
            variant={search.status === filter.status ? "default" : "outline"}
          >
            <Link
              from={Route.fullPath}
              search={(prev) => ({ ...prev, status: filter.status, page: undefined })}
            >
              {filter.label}
            </Link>
          </Button>
        ))}
      </div>
      <FormStatus error={error} notice="" />

      {enquiries.length ? (
        <ul className="space-y-4">
          {enquiries.map((item) => (
            <li key={item.id} className="rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="min-w-0 font-semibold break-words">
                  {item.name}
                  {item.status === "new" ? (
                    <span className="ml-3 rounded-full bg-primary px-2.5 py-0.5 text-xs text-primary-foreground">
                      New
                    </span>
                  ) : null}
                </h3>
                <time className="text-xs text-muted-foreground">
                  {new Date(item.created_at).toLocaleString("en-GB")}
                </time>
              </div>
              <p className="mt-2 text-sm break-words text-muted-foreground">
                {[item.email, item.phone, item.service].filter(Boolean).join(" · ")}
              </p>
              <p className="mt-4 break-words whitespace-pre-line">{item.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a
                    href={`mailto:${item.email}?subject=${encodeURIComponent("Your enquiry to Baffah Labs and Solutions")}`}
                  >
                    Reply by email
                  </a>
                </Button>
                {item.phone ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`tel:${item.phone.replace(/\s/g, "")}`}>Call</a>
                  </Button>
                ) : null}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setStatus(item.id, item.status === "new" ? "read" : "new")}
                >
                  {item.status === "new" ? "Mark as read" : "Mark as new"}
                </Button>
                <ConfirmDelete
                  title={`the enquiry from ${item.name}`}
                  onConfirm={() => remove(item.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed bg-card p-6 text-sm text-muted-foreground">
          {search.q || search.status ? "No enquiries match." : "No enquiries yet."}
        </p>
      )}

      {total > PAGE_SIZE || page > 1 ? (
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => navigate({ search: (prev) => ({ ...prev, page: page - 1 }) })}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">Page {page}</span>
          <Button
            variant="outline"
            disabled={page * PAGE_SIZE >= total}
            onClick={() => navigate({ search: (prev) => ({ ...prev, page: page + 1 }) })}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
