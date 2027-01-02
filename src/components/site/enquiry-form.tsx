import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";

const OTHER = "Something else";

export function EnquiryForm({
  services,
  defaultService = "",
  defaultMessage = "",
}: {
  services: string[];
  defaultService?: string;
  defaultMessage?: string;
}) {
  const send = useServerFn(submitEnquiry);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService,
      message: defaultMessage,
      trap: "",
    },
  });
  const sending = form.formState.isSubmitting;

  async function onSubmit(values: EnquiryInput) {
    setFailed(false);
    try {
      const result = await send({ data: values });
      if (result.ok) setSent(true);
      else setFailed(true);
    } catch {
      setFailed(true);
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border bg-card p-8 text-center sm:p-12">
        <CircleCheck className="mx-auto size-12 text-primary" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-bold">Enquiry received</h2>
        <p className="mt-3 text-muted-foreground">Thank you. Your message has been saved.</p>
        <Button
          variant="outline"
          size="xl"
          className="mt-8"
          onClick={() => {
            form.reset();
            setSent(false);
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const textFields = [
    { name: "name", label: "Full name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email address", type: "email", autoComplete: "email" },
    { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
  ] as const;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="grid gap-5 rounded-2xl border bg-card p-6 sm:grid-cols-2 sm:p-8"
      >
        {textFields.map(({ name, label, type, autoComplete }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                  <Input type={type} autoComplete={autoComplete} className="h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Service (optional)</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {[...services, OTHER].map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Your message</FormLabel>
              <FormControl>
                <Textarea rows={6} maxLength={2000} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="hidden" aria-hidden="true">
          <input tabIndex={-1} autoComplete="off" {...form.register("trap")} />
        </div>
        {failed ? (
          <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">
            Your enquiry could not be sent. Please try again.
          </p>
        ) : null}
        <Button type="submit" size="xl" className="sm:col-span-2" disabled={sending}>
          {sending ? "Sending..." : "Send enquiry"}
        </Button>
        <p className="text-xs text-muted-foreground sm:col-span-2">
          We use these details only to respond to your enquiry. See our{" "}
          <Link to="/privacy" className="font-semibold text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </Form>
  );
}
