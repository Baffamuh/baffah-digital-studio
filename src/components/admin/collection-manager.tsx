import { Link, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AdminHeading, ConfirmDelete, FormStatus } from "@/components/admin/shared";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formValues, type Collection, type Field } from "@/lib/admin-collections";
import { adminDb, asText, type Row } from "@/lib/admin-db";
import { IMAGE_TYPES, imageProblem, removeImage, uploadImage } from "@/lib/admin-media";
import { slugify } from "@/lib/admin-utils";
import { serviceIconChoices } from "@/lib/service-icons";

/** Add, edit, publish and delete the entries of one kind of content. */
export function CollectionManager({
  collection,
  rows,
  images,
}: {
  collection: Collection;
  rows: Row[];
  images: Record<string, string>;
}) {
  const router = useRouter();
  // null: form closed. "new": adding. Otherwise the entry being edited.
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const current = editing === "new" ? null : editing;
  const imageField = collection.fields.find((field) => field.kind === "image");

  function open(target: Row | "new" | null) {
    setError("");
    setNotice("");
    setEditing(target);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setNotice("");
    const result = formValues(collection.fields, form);
    if ("error" in result) return setError(result.error);
    const values = result.values;

    const oldImage = imageField ? asText(current?.[imageField.name]) : "";
    let uploaded = "";
    setBusy(true);
    try {
      if (imageField) {
        const file = form.get(imageField.name);
        if (file instanceof File && file.size > 0) {
          const problem = imageProblem(file);
          if (problem) throw new Error(problem);
          uploaded = await uploadImage(collection.imageFolder ?? "other", file);
          values[imageField.name] = uploaded;
        } else if (form.get("remove_image") === "on") {
          values[imageField.name] = null;
        }
      }

      const table = () => adminDb().from(collection.table);
      let saved;
      if (current) {
        saved = await table().update(values).eq("id", current.id).select("id").single();
      } else if (collection.slug) {
        const slug = slugify(asText(values["title"])) || collection.noun;
        saved = await table()
          .insert({ ...values, slug })
          .select("id")
          .single();
        // Another entry already has this web address, so make this one different.
        if (saved.error?.code === "23505") {
          saved = await table()
            .insert({ ...values, slug: `${slug}-${crypto.randomUUID().slice(0, 4)}` })
            .select("id")
            .single();
        }
      } else {
        saved = await table().insert(values).select("id").single();
      }
      if (saved.error) throw new Error("It could not be saved. Please try again.");

      const replaced = imageField && imageField.name in values && oldImage;
      if (replaced && values[imageField.name] !== oldImage) await removeImage(oldImage);
      setNotice(current ? "Changes saved." : `New ${collection.noun} saved.`);
      setEditing(null);
      await router.invalidate();
    } catch (cause) {
      if (uploaded) await removeImage(uploaded);
      setError(cause instanceof Error ? cause.message : "It could not be saved.");
    }
    setBusy(false);
  }

  async function setPublished(row: Row, published: boolean) {
    setError("");
    setNotice("");
    const result = await adminDb()
      .from(collection.table)
      .update({ published })
      .eq("id", row.id)
      .select("id")
      .single();
    if (result.error) return setError("It could not be changed. Please try again.");
    setNotice(published ? "Published. Visitors can see it." : "Hidden from visitors.");
    await router.invalidate();
  }

  async function remove(row: Row) {
    setError("");
    setNotice("");
    const result = await adminDb()
      .from(collection.table)
      .delete()
      .eq("id", row.id)
      .select("id")
      .single();
    if (result.error) return setError("It could not be deleted. Please try again.");
    const image = imageField ? asText(row[imageField.name]) : "";
    if (image) await removeImage(image);
    if (current?.id === row.id) setEditing(null);
    setNotice("Deleted.");
    await router.invalidate();
  }

  return (
    <div className="space-y-5">
      <AdminHeading title={collection.title} description={collection.description} />
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => open("new")}>Add {collection.noun}</Button>
        <Button asChild variant="outline">
          <Link to={collection.publicPath}>View on website</Link>
        </Button>
      </div>
      <FormStatus error={editing ? "" : error} notice={notice} />

      {editing ? (
        <form
          key={current?.id ?? "new"}
          onSubmit={save}
          aria-label={`${current ? "Edit" : "Add"} ${collection.noun}`}
          className="space-y-5 rounded-xl border border-primary/40 bg-card p-5 sm:p-6"
        >
          <h3 className="font-semibold">
            {current ? "Edit" : "Add"} {collection.noun}
          </h3>
          {collection.fields.map((field) => (
            <FieldInput key={field.name} field={field} row={current} images={images} />
          ))}
          <div className="flex items-center gap-3">
            <Checkbox
              id="published"
              name="published"
              defaultChecked={current ? current["published"] === true : false}
            />
            <Label htmlFor="published">Published (visitors can see it)</Label>
          </div>
          <FormStatus error={error} notice="" />
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => open(null)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      {rows.length ? (
        <ul className="space-y-3">
          {rows.map((row) => {
            const title = asText(row[collection.titleColumn]);
            const image = imageField ? images[asText(row[imageField.name])] : undefined;
            return (
              <li key={row.id} className="rounded-xl border bg-card p-5">
                <div className="flex items-start gap-4">
                  {image ? (
                    <img src={image} alt="" className="size-14 shrink-0 rounded-md object-cover" />
                  ) : null}
                  <div className="min-w-0">
                    <h3 className="font-semibold break-words">{title}</h3>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      {row["published"] === true ? "Published" : "Hidden / draft"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      open(row);
                      window.scrollTo({ top: 0 });
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPublished(row, row["published"] !== true)}
                  >
                    {row["published"] === true ? "Unpublish" : "Publish"}
                  </Button>
                  <ConfirmDelete title={title} onConfirm={() => remove(row)} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed bg-card p-6 text-sm text-muted-foreground">
          Nothing here yet.
        </p>
      )}
    </div>
  );
}

function FieldInput({
  field,
  row,
  images,
}: {
  field: Field;
  row: Row | null;
  images: Record<string, string>;
}) {
  const id = `field-${field.name}`;
  const value = row?.[field.name];
  const common = {
    id,
    name: field.name,
    required: field.required,
    ...(field.max ? { maxLength: field.max } : {}),
  };
  let control;
  if (field.kind === "textarea" || field.kind === "lines") {
    control = (
      <Textarea
        {...common}
        rows={field.rows ?? (field.kind === "lines" ? 5 : 3)}
        defaultValue={Array.isArray(value) ? value.join("\n") : asText(value)}
      />
    );
  } else if (field.kind === "icon") {
    control = (
      <Select name={field.name} defaultValue={asText(value) || "code"}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {serviceIconChoices.map((choice) => (
            <SelectItem key={choice.value} value={choice.value}>
              {choice.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  } else if (field.kind === "image") {
    const preview = images[asText(value)];
    return (
      <div className="space-y-2">
        <Label htmlFor={id}>{field.label} (optional)</Label>
        {preview ? (
          <img src={preview} alt="Current picture" className="h-28 rounded-md border" />
        ) : null}
        <Input id={id} name={field.name} type="file" accept={Object.keys(IMAGE_TYPES).join(",")} />
        <p className="text-xs text-muted-foreground">PNG, JPG, WebP or AVIF, under 5 MB.</p>
        {asText(value) ? (
          <div className="flex items-center gap-3">
            <Checkbox id="remove_image" name="remove_image" />
            <Label htmlFor="remove_image">Remove the current picture</Label>
          </div>
        ) : null}
      </div>
    );
  } else if (field.kind === "number") {
    control = <Input {...common} type="number" step="1" defaultValue={Number(value ?? 0)} />;
  } else if (field.kind === "date") {
    control = (
      <Input
        {...common}
        type="date"
        defaultValue={(asText(value) || new Date().toISOString()).slice(0, 10)}
      />
    );
  } else {
    control = (
      <Input
        {...common}
        {...(field.kind === "url" ? { inputMode: "url" as const, autoCapitalize: "none" } : {})}
        defaultValue={asText(value)}
      />
    );
  }
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{field.label}</Label>
      {control}
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
    </div>
  );
}
