import { getRouteApi, useRouterState } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { normalizeWhatsapp } from "@/lib/admin-utils";

const rootRoute = getRouteApi("__root__");

export function QuickWhatsapp() {
  const settings = rootRoute.useLoaderData()?.contactSettings;
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const number = normalizeWhatsapp(settings?.whatsapp ?? "");
  if (!number || pathname === "/auth" || pathname.startsWith("/admin")) return null;

  return (
    <div className="pointer-events-none sticky bottom-0 z-30 flex h-0 justify-end px-4 sm:px-6">
      <Button
        asChild
        variant="cyan"
        className="pointer-events-auto absolute bottom-[max(1rem,env(safe-area-inset-bottom))] h-12 rounded-full border border-navy/10 px-4 shadow-lg"
      >
        <a
          href={`https://wa.me/${number}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
      </Button>
    </div>
  );
}
