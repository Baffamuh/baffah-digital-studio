import { useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { FormStatus } from "@/components/admin/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";

export type LegalRecord = {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

/** Editor for the Privacy Policy and Terms pages. */
export function LegalEditor({ page }: { page: LegalRecord }) {
  const router = useRouter();
  const [title, setTitle] = useState(page.title);
  const [intro, setIntro] = useState(page.intro);
  const [sections, setSections] = useState(() =>
    page.sections.map((section) => ({ ...section, key: crypto.randomUUID() })),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function change(key: string, field: "heading" | "body", value: string) {
    setSections((items) =>
      items.map((item) => (item.key === key ? { ...item, [field]: value } : item)),
    );
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    const cleaned = sections.map(({ heading, body }) => ({
      heading: heading.trim(),
      body: body.trim(),
    }));
    if (!title.trim() || cleaned.some((section) => !section.heading || !section.body)) {
      return setError("Fill in the title, and both boxes of every section.");
    }
    if (new Set(cleaned.map((section) => section.heading)).size !== cleaned.length) {
      return setError("Give every section a different heading.");
    }
    setBusy(true);
    const result = await supabase
      .from("pages")
      .update({
        title: title.trim(),
        intro: intro.trim(),
        sections: cleaned,
        updated_at: new Date().toISOString(),
      })
      .eq("slug", page.slug)
      .select("slug")
      .single();
    if (result.error) setError("The page could not be saved.");
    else {
      setNotice("Page saved.");
      await router.invalidate();
    }
    setBusy(false);
  }

  return (
    <form
      onSubmit={save}
      aria-label={page.slug === "privacy" ? "Privacy Policy" : "Terms"}
      className="space-y-4 pt-2"
    >
      <div className="space-y-2">
        <Label htmlFor={`${page.slug}-title`}>Page title</Label>
        <Input
          id={`${page.slug}-title`}
          value={title}
          maxLength={100}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${page.slug}-intro`}>Introduction</Label>
        <Textarea
          id={`${page.slug}-intro`}
          value={intro}
          onChange={(event) => setIntro(event.target.value)}
        />
      </div>
      {sections.map((section, index) => (
        <fieldset key={section.key} className="space-y-3 rounded-lg border p-4">
          <legend className="px-1 text-sm font-semibold">Section {index + 1}</legend>
          <Input
            aria-label={`Section ${index + 1} heading`}
            value={section.heading}
            maxLength={150}
            onChange={(event) => change(section.key, "heading", event.target.value)}
          />
          <Textarea
            aria-label={`Section ${index + 1} text`}
            rows={4}
            value={section.body}
            onChange={(event) => change(section.key, "body", event.target.value)}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSections((items) => items.filter((item) => item.key !== section.key))}
          >
            Remove section
          </Button>
        </fieldset>
      ))}
      <FormStatus error={error} notice={notice} />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>
          {busy ? "Saving..." : "Save page"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setSections((items) => [...items, { heading: "", body: "", key: crypto.randomUUID() }])
          }
        >
          Add section
        </Button>
      </div>
    </form>
  );
}
