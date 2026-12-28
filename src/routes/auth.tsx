import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/site";

// Accounts can only be created for email addresses the owner approved; the database refuses others.
export const Route = createFileRoute("/auth")({
  head: () => {
    const head = pageHead("Administrator sign in", "Sign in for website administrators.");
    return { meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
      else setReady(true);
    });
  }, [navigate]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const credentials = {
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    };
    setBusy(true);
    setError("");
    setNotice("");

    if (creating) {
      const result = await supabase.auth.signUp({
        ...credentials,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      if (result.error) {
        setError(signUpMessage(result.error));
      } else {
        setCreating(false);
        setNotice(
          "Check your email and open the confirmation link, then sign in here. If you already have an account, just sign in.",
        );
      }
      setBusy(false);
      return;
    }

    const result = await supabase.auth.signInWithPassword(credentials);
    if (result.error) {
      setError(
        result.error.code === "email_not_confirmed"
          ? "Confirm your email first, using the link we sent you."
          : "Sign in failed. Check your email and password.",
      );
      setBusy(false);
      return;
    }
    await navigate({ to: "/admin", replace: true });
  }

  return (
    <main className="bg-surface px-5 py-20">
      <div className="mx-auto max-w-sm rounded-2xl border bg-card p-7">
        <h1 className="text-2xl font-bold">
          {creating ? "Create admin account" : "Administrator sign in"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {creating ? "Only approved email addresses can register." : "For authorised staff only."}
        </p>
        <form onSubmit={submit} className="mt-7 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={creating ? "new-password" : "current-password"}
              minLength={creating ? 8 : undefined}
              required
            />
            {creating ? (
              <p className="text-xs text-muted-foreground">Use at least 8 characters.</p>
            ) : null}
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
          <Button type="submit" size="xl" className="w-full" disabled={!ready || busy}>
            {creating
              ? busy
                ? "Creating..."
                : "Create account"
              : busy
                ? "Signing in..."
                : "Sign in"}
          </Button>
        </form>
        <Button
          variant="link"
          className="mt-4 w-full"
          disabled={busy}
          onClick={() => {
            setCreating(!creating);
            setError("");
            setNotice("");
          }}
        >
          {creating ? "Back to sign in" : "Create admin account"}
        </Button>
      </div>
    </main>
  );
}

function signUpMessage(error: { code?: string | undefined; message: string }) {
  // The database refuses emails that are not on the approved list.
  if (error.message.includes("Database error")) {
    return "This email is not approved for an admin account.";
  }
  if (error.code === "weak_password") {
    return "Choose a stronger password that is not commonly used.";
  }
  if (error.code === "over_email_send_rate_limit") {
    return "Too many emails were sent. Please wait a while and try again.";
  }
  return "The account could not be created. Please try again.";
}
