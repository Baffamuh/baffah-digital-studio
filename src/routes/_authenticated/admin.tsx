import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { Inbox, LogOut } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { WebsiteManager } from "@/components/site/website-manager";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => {
    const head = pageHead("Dashboard", "Website administrator dashboard.");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  // Database access rules enforce who can read; this check only chooses what to show.
  loader: async ({ context }) => {
    const role = await supabase.rpc("has_role", { _user_id: context.user.id, _role: "admin" });
    if (role.error) throw new Error("Could not check your access.");
    if (!role.data)
      return { email: context.user.email, isAdmin: false, enquiries: [], websites: [] };
    const enquiries = await supabase
      .from("enquiries")
      .select("id, name, email, phone, service, message, status, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (enquiries.error) throw new Error("Could not load enquiries.");
    const websites = await supabase
      .from("projects")
      .select("id, title, summary, url, image_path, published, price_label, for_sale")
      .order("sort_order")
      .order("created_at", { ascending: false });
    if (websites.error) throw new Error("Could not load your websites.");
    return {
      email: context.user.email,
      isAdmin: true,
      enquiries: enquiries.data,
      websites: websites.data,
    };
  },
  component: AdminPage,
});

function AdminPage() {
  const { email, isAdmin, enquiries, websites } = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();

  async function signOut() {
    await supabase.auth.signOut();
    router.clearCache();
    await navigate({ to: "/auth", replace: true });
  }

  async function markRead(id: string) {
    await supabase.from("enquiries").update({ status: "read" }).eq("id", id);
    await router.invalidate();
  }

  return (
    <main className="min-h-[60vh] bg-surface">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="mt-1 text-sm break-words text-muted-foreground">Signed in as {email}</p>
          </div>
          <Button variant="outline" onClick={signOut}>
            <LogOut />
            Sign out
          </Button>
        </div>

        {!isAdmin ? (
          <p className="mt-10 rounded-xl border bg-card p-6">
            This account does not have administrator access.
          </p>
        ) : (
          <>
            <WebsiteManager websites={websites} />
            <section className="mt-10">
              <h2 className="text-xl font-semibold">Enquiries</h2>
              {enquiries.length === 0 ? (
                <div className="mt-5">
                  <EmptyState
                    icon={Inbox}
                    title="No enquiries yet"
                    text="Messages sent from the contact page will appear here."
                  />
                </div>
              ) : (
                <ul className="mt-5 space-y-4">
                  {enquiries.map((item) => (
                    <li key={item.id} className="rounded-xl border bg-card p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold break-words">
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
                        <a href={`mailto:${item.email}`} className="text-primary hover:underline">
                          {item.email}
                        </a>
                        {item.phone ? ` · ${item.phone}` : ""}
                        {item.service ? ` · ${item.service}` : ""}
                      </p>
                      <p className="mt-4 break-words whitespace-pre-line">{item.message}</p>
                      {item.status === "new" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-4"
                          onClick={() => markRead(item.id)}
                        >
                          Mark as read
                        </Button>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
              {enquiries.length === 100 ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  Showing the latest 100 enquiries.
                </p>
              ) : null}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
