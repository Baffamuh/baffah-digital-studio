import { createFileRoute } from "@tanstack/react-router";

import { AdminError } from "@/components/admin/shared";
import { WebsiteManager } from "@/components/site/website-manager";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/portfolio")({
  loader: async () => {
    const websites = await supabase
      .from("projects")
      .select("id, title, summary, url, image_path, published, price_label, for_sale")
      .order("sort_order")
      .order("created_at", { ascending: false });
    if (websites.error) throw new Error("Could not load your websites.");
    return websites.data;
  },
  errorComponent: AdminError,
  component: PortfolioAdmin,
});

function PortfolioAdmin() {
  return <WebsiteManager websites={Route.useLoaderData()} />;
}
