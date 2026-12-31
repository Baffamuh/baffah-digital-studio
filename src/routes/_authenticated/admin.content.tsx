import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { LegalEditor } from "@/components/admin/legal-editor";
import { AdminError, AdminHeading, FormStatus } from "@/components/admin/shared";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { contentFields, contentOverrides, contentText } from "@/lib/site-content";

const sectionsSchema = z.array(z.object({ heading: z.string(), body: z.string() })).catch([]);

export const Route = createFileRoute("/_authenticated/admin/content")({
  loader: async () => {
    const [settings, pages] = await Promise.all([
      supabase.from("site_settings").select("content").single(),
      supabase.from("pages").select("slug, title, intro, sections").order("slug"),
    ]);
    if (settings.error || pages.error) throw new Error("Could not load your website text.");
    return {
      content: contentOverrides(settings.data.content),
      pages: pages.data.map((page) => ({ ...page, sections: sectionsSchema.parse(page.sections) })),
    };
  },
  errorComponent: AdminError,
  component: ContentPage,
});

const groups = [...new Set(contentFields.map((field) => field.group))];

function ContentPage() {
  const { content, pages } = Route.useLoaderData();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    setNotice("");
    const result = await supabase
      .from("site_settings")
      .update({ content: contentOverrides(values), updated_at: new Date().toISOString() })
      .eq("id", true)
      .select("id")
      .single();
    if (result.error) setError("Your text could not be saved.");
    else {
      setNotice("Saved. The website now shows this text.");
      await router.invalidate();
    }
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <AdminHeading
        title="Website text"
        description="Change the wording on your public pages. Empty a box to get the original back."
      />
      <form onSubmit={save} className="space-y-4 rounded-xl border bg-card p-5 sm:p-6">
        {/* forceMount keeps closed boxes in the form, so saving never drops their wording. */}
        <Accordion type="multiple">
          {groups.map((group) => (
            <AccordionItem key={group} value={group}>
              <AccordionTrigger className="text-base font-semibold">{group}</AccordionTrigger>
              <AccordionContent forceMount className="space-y-4 data-[state=closed]:hidden">
                {contentFields
                  .filter((field) => field.group === group)
                  .map((field) => (
                    <div key={field.key} className="space-y-2 px-1">
                      <Label htmlFor={field.key}>{field.label}</Label>
                      <Textarea
                        id={field.key}
                        name={field.key}
                        defaultValue={contentText(content, field.key)}
                        maxLength={600}
                      />
                    </div>
                  ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <FormStatus error={error} notice={notice} />
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save website text"}
        </Button>
      </form>

      <div className="rounded-xl border bg-card px-5 sm:px-6">
        <Accordion type="multiple">
          {pages.map((page) => (
            <AccordionItem key={page.slug} value={page.slug}>
              <AccordionTrigger className="text-base font-semibold">{page.title}</AccordionTrigger>
              <AccordionContent>
                <LegalEditor page={page} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
