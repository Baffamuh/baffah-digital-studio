import { useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { normalizeWebsiteUrl } from "@/lib/website-url";

export type Website = {
  id: string;
  title: string;
  summary: string;
  url: string | null;
  image_path: string | null;
  published: boolean;
};

const BUCKET = "site-media";
const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
};

/** Administrator form and list for the websites shown in the portfolio. */
export function WebsiteManager({ websites }: { websites: Website[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Website | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setError("");
    setNotice("");

    const url = normalizeWebsiteUrl(String(form.get("url")));
    if (!url) return setError("Enter a valid website link, such as www.example.com.");

    const file = form.get("image");
    const image = file instanceof File && file.size > 0 ? file : null;
    const extension = image ? IMAGE_TYPES[image.type] : undefined;
    if (image && (!extension || image.size > 5 * 1024 * 1024)) {
      return setError("The picture must be a PNG, JPG, WebP or AVIF file under 5 MB.");
    }

    setBusy(true);
    let imagePath = editing?.image_path ?? null;
    if (image) {
      const path = `projects/${crypto.randomUUID()}.${extension}`;
      const upload = await supabase.storage.from(BUCKET).upload(path, image);
      if (upload.error) {
        setBusy(false);
        return setError("The picture could not be uploaded. Please try again.");
      }
      imagePath = path;
    }

    const values = {
      title: String(form.get("title")).trim(),
      summary: String(form.get("summary")).trim(),
      url,
      image_path: imagePath,
    };
    const result = editing
      ? await supabase.from("projects").update(values).eq("id", editing.id).select("id").single()
      : await supabase
          .from("projects")
          .insert({ ...values, published: true })
          .select("id")
          .single();

    if (result.error) {
      if (image && imagePath) await supabase.storage.from(BUCKET).remove([imagePath]);
      setBusy(false);
      return setError("The website could not be saved. Please try again.");
    }
    if (image && editing?.image_path) {
      await supabase.storage.from(BUCKET).remove([editing.image_path]);
    }

    setNotice(editing ? "Changes saved." : "Website added. Visitors can now see it.");
    formElement.reset();
    setEditing(null);
    await router.invalidate();
    setBusy(false);
  }

  async function setPublished(website: Website, published: boolean) {
    setError("");
    setNotice("");
    const result = await supabase
      .from("projects")
      .update({ published })
      .eq("id", website.id)
      .select("id")
      .single();
    if (result.error) return setError("The website could not be changed. Please try again.");
    await router.invalidate();
  }

  async function remove(website: Website) {
    setError("");
    setNotice("");
    const result = await supabase
      .from("projects")
      .delete()
      .eq("id", website.id)
      .select("id")
      .single();
    if (result.error) return setError("The website could not be deleted. Please try again.");
    if (website.image_path) await supabase.storage.from(BUCKET).remove([website.image_path]);
    if (editing?.id === website.id) setEditing(null);
    await router.invalidate();
  }

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">Your websites</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Websites you add here appear on the home page and the Portfolio page.
      </p>

      <form
        key={editing?.id ?? "new"}
        onSubmit={save}
        className="mt-5 space-y-5 rounded-xl border bg-card p-6"
      >
        <h3 className="font-semibold">{editing ? "Edit website" : "Add a website"}</h3>
        <div className="space-y-2">
          <Label htmlFor="title">Website name</Label>
          <Input
            id="title"
            name="title"
            defaultValue={editing?.title}
            maxLength={100}
            pattern=".*\S.*"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="url">Website link</Label>
          <Input
            id="url"
            name="url"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            placeholder="www.example.com"
            defaultValue={editing?.url ?? ""}
            maxLength={500}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="summary">Short description (optional)</Label>
          <Textarea id="summary" name="summary" defaultValue={editing?.summary} maxLength={400} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="image">
            {editing?.image_path ? "Replace picture (optional)" : "Picture (optional)"}
          </Label>
          <Input id="image" name="image" type="file" accept={Object.keys(IMAGE_TYPES).join(",")} />
          <p className="text-xs text-muted-foreground">A screenshot of the website works well.</p>
        </div>

        {error ? (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p role="status" className="text-sm font-medium text-primary">
            {notice}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving..." : editing ? "Save changes" : "Add website"}
          </Button>
          {editing ? (
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>

      {websites.length ? (
        <ul className="mt-5 space-y-4">
          {websites.map((website) => (
            <li key={website.id} className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold break-words">
                {website.title}
                {website.published ? null : (
                  <span className="ml-3 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                    Hidden
                  </span>
                )}
              </h3>
              <p className="mt-1 text-sm break-all text-muted-foreground">{website.url}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setError("");
                    setNotice("");
                    setEditing(website);
                    document.getElementById("title")?.focus();
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPublished(website, !website.published)}
                >
                  {website.published ? "Hide" : "Show"}
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete {website.title}?</AlertDialogTitle>
                      <AlertDialogDescription>
                        It will be removed from your public website. This cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => remove(website)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
