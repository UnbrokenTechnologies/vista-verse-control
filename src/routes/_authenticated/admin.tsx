import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CompanyBrand } from "@/components/site/CompanyBrand";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin panel — Vantora Travels" }, { name: "description", content: "Manage Vantora Travels website content and bookings." }, { property: "og:title", content: "Admin panel — Vantora Travels" }, { property: "og:description", content: "Website content and booking management." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const links = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/bookings", label: "Bookings" },
  { to: "/admin/enquiries", label: "Enquiries" },
  { to: "/admin/messages", label: "Contact messages" },
  { to: "/admin/packages", label: "Packages" },
  { to: "/admin/itinerary", label: "Itineraries" },
  { to: "/admin/destinations", label: "Destinations" },
  { to: "/admin/categories", label: "Categories" },
  { to: "/admin/offers", label: "Offers" },
  { to: "/admin/hero", label: "Hero slider" },
  { to: "/admin/reviews", label: "Reviews" },
  { to: "/admin/blog", label: "Blog" },
  { to: "/admin/faqs", label: "FAQs" },
  { to: "/admin/menu", label: "Website menu" },
  { to: "/admin/stats", label: "Statistics" },
  { to: "/admin/settings", label: "Settings" },
] as const;

function AdminLayout() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: isAdmin, isLoading } = useQuery({
    queryKey: ["is_admin", user.id],
    queryFn: async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      return Boolean(data);
    },
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (isLoading) return <p className="p-10 text-sm text-foreground/50">Loading…</p>;
  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div>
          <h1 className="text-2xl">No admin access</h1>
          <p className="mt-2 text-sm text-foreground/60">This account isn't an administrator.</p>
          <button onClick={signOut} className="mt-4 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-y-auto bg-primary p-4 text-primary-foreground md:flex">
        <div className="px-3 pb-6"><CompanyBrand inverse admin /></div>
        <nav className="flex flex-1 flex-col gap-0.5 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/admin" }}
              className="rounded-lg px-3 py-2 text-primary-foreground/70 hover:text-primary-foreground"
              activeProps={{ className: "bg-primary-foreground/10 text-primary-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-4 truncate px-3 text-xs text-primary-foreground/50">{user.email}</p>
        <button onClick={signOut} className="mt-2 rounded-lg px-3 py-2 text-left text-sm text-accent">
          Sign out
        </button>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="border-b border-border p-3 md:hidden"><CompanyBrand admin /></div>
        <div className="flex gap-2 overflow-x-auto border-b border-primary/10 p-3 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="shrink-0 rounded-full px-3 py-1 text-xs ring-1 ring-primary/15">
              {l.label}
            </Link>
          ))}
        </div>
        <main className="p-6 sm:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
