import { z } from "zod";

/** Limits mirror the checks on the enquiries table. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  phone: z.string().trim().max(30, "Phone number is too long"),
  service: z.string().trim().max(100),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(2000, "Keep your message under 2000 characters"),
  /** Hidden field people never fill in; bots often do. */
  trap: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
