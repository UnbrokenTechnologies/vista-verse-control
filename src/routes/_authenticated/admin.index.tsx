import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { rupees } from "@/lib/images";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: Overview,
});

function Overview() {
  const { data } = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [bookings, enquiries, packages, messages] = await Promise.all([
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("packages").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("is_read", false),
      ]);
      return {
        bookings: bookings.data ?? [],
        enquiries: enquiries.data ?? [],
        packages: packages.count ?? 0,
        unread: messages.count ?? 0,
      };
    },
  });

  const confirmedRevenue = (data?.bookings ?? [])
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((s, b) => s + Number(b.amount), 0);
  const newEnquiries = (data?.enquiries ?? []).filter((e) => e.status === "new").length;

  const kpis = [
    { label: "Total bookings", value: data?.bookings.length ?? 0 },
    { label: "New enquiries", value: newEnquiries },
    { label: "Confirmed revenue", value: rupees(confirmedRevenue) },
    { label: "Active packages", value: data?.packages ?? 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1">Admin</p>
        <h1 className="text-3xl">Operations dashboard</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
            <p className="text-xs tracking-wider text-foreground/50 uppercase">{k.label}</p>
            <p className="mt-2 font-display text-3xl">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Recent bookings" to="/admin/bookings">
          {(data?.bookings ?? []).slice(0, 6).map((b) => (
            <li key={b.id} className="flex justify-between gap-4 py-2.5 text-sm">
              <span>
                <span className="text-foreground/50">{b.reference}</span> {b.customer_name}
                <span className="block text-xs text-foreground/50">{b.package_title}</span>
              </span>
              <span className="text-right">
                {rupees(b.amount)}
                <StatusPill status={b.status} />
              </span>
            </li>
          ))}
        </Panel>
        <Panel title="Latest enquiries" to="/admin/enquiries">
          {(data?.enquiries ?? []).slice(0, 6).map((e) => (
            <li key={e.id} className="flex justify-between gap-4 py-2.5 text-sm">
              <span>
                {e.name}
                <span className="block text-xs text-foreground/50">
                  {e.phone} · {e.destination ?? "Any destination"}
                </span>
              </span>
              <StatusPill status={e.status} />
            </li>
          ))}
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, to, children }: { title: string; to: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card ring-1 ring-black/5">
      <div className="flex items-center justify-between border-b border-primary/10 px-5 py-4">
        <p className="font-display text-lg">{title}</p>
        <Link to={to} className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>
      <ul className="divide-y divide-primary/10 px-5">{children}</ul>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "confirmed" || status === "completed" || status === "converted"
      ? "bg-primary/10 text-primary"
      : status === "cancelled" || status === "lost"
        ? "bg-destructive/10 text-destructive"
        : "bg-accent/20 text-accent-foreground";
  return <span className={`ml-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tone}`}>{status}</span>;
}
