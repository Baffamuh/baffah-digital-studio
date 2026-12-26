import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/site";

// Sign-in only. Administrator accounts are created by the owner; there is no registration.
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

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
      else setReady(true);
    });
  }, [navigate]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const result = await supabase.auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    if (result.error) {
      setError("Sign in failed. Check your email and password.");
      setBusy(false);
      return;
    }
    await navigate({ to: "/admin", replace: true });
  }

  return (
    <main className="bg-surface px-5 py-20">
      <div className="mx-auto max-w-sm rounded-2xl border bg-card p-7">
        <h1 className="text-2xl font-bold">Administrator sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">For authorised staff only.</p>
        <form onSubmit={signIn} className="mt-7 space-y-5">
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
              autoComplete="current-password"
              required
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}
          <Button type="submit" size="xl" className="w-full" disabled={!ready || busy}>
            {busy ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </div>
    </main>
  );
}
