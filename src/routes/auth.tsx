import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { CompanyBrand } from "@/components/site/CompanyBrand";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Admin sign in — Vantora Travels" },
      { name: "description", content: "Sign in to manage packages, bookings and website content." },
      { property: "og:title", content: "Admin sign in — Vantora Travels" },
      { property: "og:description", content: "Admin panel sign in." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    setPending(true);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setPending(false);
      if (error) { toast.error(error.message); return; }
      navigate({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin`, data: { full_name: f.get("name") } },
      });
      setPending(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Check your email to confirm your account, then sign in.");
      setMode("in");
    }
  }

  const field = "w-full rounded-xl bg-background px-3 py-2.5 text-sm ring-1 ring-primary/15 outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="grid min-h-screen place-items-center bg-primary px-4">
      <div className="w-full max-w-sm rounded-3xl bg-card p-8">
        <CompanyBrand />
        <h1 className="mt-4 text-2xl">{mode === "in" ? "Admin sign in" : "Create admin account"}</h1>
        <p className="mt-1 text-xs text-foreground/55">The first account created becomes the administrator.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-3">
          {mode === "up" && <input name="name" placeholder="Full name" className={field} />}
          <input name="email" type="email" required placeholder="Email" className={field} />
          <input name="password" type="password" required minLength={8} placeholder="Password" className={field} />
          <button disabled={pending} className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-60">
            {pending ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}
          </button>
        </form>
        <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 text-xs text-primary underline">
          {mode === "in" ? "No account yet? Create one" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
