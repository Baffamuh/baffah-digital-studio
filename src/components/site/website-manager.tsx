import { useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type MouseEvent } from "react";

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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/price";
import { fetchWebsiteDetails } from "@/lib/website-details";
import { normalizeWebsiteUrl } from "@/lib/website-url";

export type Website = {
  id: string;
  title: string;
  summary: string;
  url: string | null;
  image_path: string | null;
  published: boolean;
  price_label: string;
  for_sale: boolean;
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
  const [fetching, setFetching] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!screenshot) return setPreview("");
    const objectUrl = URL.createObjectURL(screenshot);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [screenshot]);

  function startEditing(website: Website | null) {
    setError("");
    setNotice("");
    setScreenshot(null);
    setEditing(website);
  }

  /** Fills the empty boxes with the website's own wording and takes a picture of it. */
  async function fillFromWebsite(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    setError("");
    setNotice("");
    const url = normalizeWebsiteUrl(field("url").value);
    if (!url) return setError("Enter a valid website link, such as www.example.com.");

    setFetching(true);
    try {
      const details = await fetchWebsiteDetails(url);
      if (!field("title").value.trim()) field("title").value = details.title;
      if (!field("summary").value.trim()) field("summary").value = details.description;
      field("image").value = "";
      setScreenshot(details.screenshot);
      setNotice(
        details.screenshot
          ? "Details filled in. Check them, then save."
          : "No picture could be taken. You can choose one yourself, then save.",
      );
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message === "daily-limit"
          ? "The free daily limit is used up. Try again tomorrow, or add the details yourself."
          : "The website's details could not be read. You can add them yourself.",
      );
    }
    setFetching(false);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setError("");
    setNotice("");

    const url = normalizeWebsiteUrl(String(form.get("url")));
    if (!url) return setError("Enter a valid website link, such as www.example.com.");

    const file = form.get("image");
    const image = file instanceof File && file.size > 0 ? file : screenshot;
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
      price_label: formatPrice(String(form.get("price"))),
      for_sale: form.get("for_sale") === "on",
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
    setScreenshot(null);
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
    if (editing?.id === website.id) startEditing(null);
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
            onChange={() => setScreenshot(null)}
            required
          />
          <Button type="button" variant="outline" disabled={fetching} onClick={fillFromWebsite}>
            {fetching ? "Reading the website..." : "Fill from website"}
          </Button>
          <p className="text-xs text-muted-foreground">
            Gets the name, description and a screenshot from the website. The link is sent to
            Microlink, a free service with a small daily limit.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="summary">Short description (optional)</Label>
          <Textarea id="summary" name="summary" defaultValue={editing?.summary} maxLength={400} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price (optional)</Label>
          <Input
            id="price"
            name="price"
            placeholder="150000"
            defaultValue={editing?.price_label}
            maxLength={50}
          />
          <p className="text-xs text-muted-foreground">
            A number is shown in Naira. You can also write words, such as Negotiable. Visitors can
            see the price.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox id="for_sale" name="for_sale" defaultChecked={editing?.for_sale ?? false} />
          <Label htmlFor="for_sale">This project is for sale</Label>
        </div>
        <div className="space-y-2">
          <Label htmlFor="image">
            {editing?.image_path ? "Replace picture (optional)" : "Picture (optional)"}
          </Label>
          {preview ? (
            <img
              src={preview}
              alt="Screenshot taken from the website"
              className="aspect-video w-full max-w-sm rounded-md border object-cover object-top"
            />
          ) : null}
          <Input
            id="image"
            name="image"
            type="file"
            accept={Object.keys(IMAGE_TYPES).join(",")}
            onChange={() => setScreenshot(null)}
          />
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
          <Button type="submit" disabled={busy || fetching}>
            {busy ? "Saving..." : editing ? "Save changes" : "Add website"}
          </Button>
          {editing ? (
            <Button type="button" variant="outline" onClick={() => startEditing(null)}>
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
              {website.for_sale || website.price_label ? (
                <p className="mt-2 text-sm font-semibold break-words">
                  {[website.for_sale ? "For sale" : "", website.price_label]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    startEditing(website);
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
