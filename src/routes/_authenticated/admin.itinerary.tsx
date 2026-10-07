import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CrudTable } from "@/components/admin/CrudTable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/itinerary")({
  head: () => ({ meta: [{ title: "Itinerary — Vantora Travels Admin" }, { name: "description", content: "Manage itinerary for Vantora Travels." }, { property: "og:title", content: "Itinerary — Vantora Travels Admin" }, { property: "og:description", content: "Manage itinerary for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ItineraryAdmin,
});

function ItineraryAdmin() {
  const { data: pkgs } = useQuery({
    queryKey: ["admin", "pkg-options"],
    queryFn: async () => (await supabase.from("packages").select("id,title").order("display_order")).data ?? [],
  });
  if (!pkgs) return <p className="text-sm text-foreground/50">Loading…</p>;
  return (
    <CrudTable
      table="itinerary_days"
      title="Package itineraries"
      orderBy="day_number"
      columns={["day_number", "title"]}
      fields={[
        { key: "package_id", label: "Package", type: "select", options: pkgs.map((p) => ({ value: p.id, label: p.title })) },
        { key: "day_number", label: "Day number", type: "number", required: true },
        { key: "title", label: "Title", required: true },
        { key: "details", label: "Details", type: "textarea" },
      ]}
    />
  );
}
