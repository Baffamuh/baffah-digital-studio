import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AdminError, AdminHeading, FormStatus } from "@/components/admin/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { normalizeWhatsapp } from "@/lib/admin-utils";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  loader: async () => {
    const { data, error } = await supabase
      .from("site_settings")
      .select("contact_email, phone, whatsapp, address")
      .single();
    if (error) throw new Error("Could not load your settings.");
    return data;
  },
  errorComponent: AdminError,
  component: Settings,
});

function Settings() {
  const settings = Route.useLoaderData();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setNotice("");
    const whatsapp = normalizeWhatsapp(String(form.get("whatsapp")));
    if (whatsapp === null) return setError("Enter a full WhatsApp number, such as 08012345678.");
    setBusy(true);
    const result = await supabase
      .from("site_settings")
      .update({
        contact_email: String(form.get("contact_email")).trim(),
        phone: String(form.get("phone")).trim(),
        whatsapp,
        address: String(form.get("address")).trim(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", true)
      .select("id")
      .single();
    if (result.error) setError("The settings could not be saved.");
    else {
      setNotice("Saved. Visitors now see these details.");
      await router.invalidate();
    }
    setBusy(false);
  }

  const fields = [
    { name: "contact_email", label: "Email", type: "email", value: settings.contact_email },
    { name: "phone", label: "Phone", type: "tel", value: settings.phone },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", value: settings.whatsapp },
    { name: "address", label: "Address", type: "text", value: settings.address },
  ];

  return (
    <div className="space-y-5">
      <AdminHeading
        title="Settings"
        description="Your public contact details. Leave a box empty to hide it."
      />
      <form onSubmit={save} className="space-y-5 rounded-xl border bg-card p-5 sm:p-6">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              id={field.name}
              name={field.name}
              type={field.type}
              defaultValue={field.value}
              maxLength={200}
            />
          </div>
        ))}
        <FormStatus error={error} notice={notice} />
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save settings"}
        </Button>
      </form>
    </div>
  );
}
