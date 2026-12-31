import { createFileRoute, Link, Outlet, useNavigate, useRouter } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import { AdminError, AdminNotFound } from "@/components/admin/shared";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { collections } from "@/lib/admin-collections";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => {
    const head = pageHead("Dashboard", "Website administrator dashboard.");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  // Database access rules enforce who can read and change; this check only chooses what to show.
  beforeLoad: async ({ context }) => {
    const role = await supabase.rpc("has_role", { _user_id: context.user.id, _role: "admin" });
    if (role.error) throw new Error("Could not check your access.");
    return { isAdmin: role.data === true };
  },
  loader: ({ context }) => ({ email: context.user.email, isAdmin: context.isAdmin }),
  errorComponent: AdminError,
  notFoundComponent: AdminNotFound,
  component: AdminLayout,
});

const linkClass =
  "rounded-md border bg-card px-3 py-2 text-sm font-medium hover:border-primary data-[status=active]:border-primary data-[status=active]:bg-primary data-[status=active]:text-primary-foreground lg:border-transparent lg:bg-transparent";

function AdminNav() {
  const section = (key: string) => (
    <Link to="/admin/$section" params={{ section: key }} className={linkClass}>
      {key === "pricing" ? "Pricing" : key === "team" ? "Team" : collections[key]?.title}
    </Link>
  );

  return (
    <nav aria-label="Dashboard" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
      <Link to="/admin" activeOptions={{ exact: true }} className={linkClass}>
        Overview
      </Link>
      <Link to="/admin/portfolio" className={linkClass}>
        Portfolio
      </Link>
      {section("services")}
      {section("products")}
      {section("pricing")}
      {section("blog")}
      <Link to="/admin/enquiries" className={linkClass}>
        Enquiries
      </Link>
      {section("faqs")}
      {section("team")}
      {section("testimonials")}
      <Link to="/admin/content" className={linkClass}>
        Website text
      </Link>
      <Link to="/admin/settings" className={linkClass}>
        Settings
      </Link>
      <Link to="/admin/images" className={linkClass}>
        Pictures
      </Link>
    </nav>
  );
}

function AdminLayout() {
  const { email, isAdmin } = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();

  async function signOut() {
    await supabase.auth.signOut();
    router.clearCache();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <main className="min-h-[60vh] bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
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
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <AdminNav />
            <div className="min-w-0">
              <Outlet />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
