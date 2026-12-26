import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { publicClient } from "./content.server";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { trap, ...fields } = data;
    const id = crypto.randomUUID();
    const { error } = await publicClient()
      .from("enquiries")
      .insert({ id, ...fields });
    if (error) {
      console.error("Enquiry could not be saved:", error.message);
      return { ok: false };
    }

    // Email alert is available on Lovable hosting only; elsewhere the enquiry is still saved.
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (apiKey && !trap) {
      await notifyOwner(
        {
          subject: "New website enquiry",
          text: `Name: ${fields.name}\nEmail: ${fields.email}\nPhone: ${fields.phone || "-"}\nService: ${fields.service || "-"}\n\n${fields.message}`,
          replyTo: fields.email,
        },
        { apiKey, idempotencyKey: `enquiry-${id}` },
      );
    }
    return { ok: true };
  });
