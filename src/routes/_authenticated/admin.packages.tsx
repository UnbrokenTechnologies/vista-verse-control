import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CrudTable } from "@/components/admin/CrudTable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin/packages")({
  head: () => ({ meta: [{ title: "Packages — Vantora Travels Admin" }, { name: "description", content: "Manage packages for Vantora Travels." }, { property: "og:title", content: "Packages — Vantora Travels Admin" }, { property: "og:description", content: "Manage packages for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: PackagesAdmin,
});

function PackagesAdmin() {
  const { data: opts } = useQuery({
    queryKey: ["admin", "package-options"],
    queryFn: async () => {
      const [c, d] = await Promise.all([
        supabase.from("categories").select("id,name").order("display_order"),
        supabase.from("destinations").select("id,name").order("display_order"),
      ]);
      return {
        categories: (c.data ?? []).map((x) => ({ value: x.id, label: x.name })),
        destinations: (d.data ?? []).map((x) => ({ value: x.id, label: x.name })),
      };
    },
  });
  if (!opts) return <p className="text-sm text-foreground/50">Loading…</p>;

  return (
    <CrudTable
      table="packages"
      title="Tour packages"
      columns={["title", "days", "nights", "price", "is_featured", "is_active"]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug (URL)", required: true },
        { key: "category_id", label: "Category", type: "select", options: opts.categories },
        { key: "destination_id", label: "Destination", type: "select", options: opts.destinations },
        { key: "days", label: "Days", type: "number" },
        { key: "nights", label: "Nights", type: "number" },
        { key: "price", label: "Price per person (₹)", type: "number" },
        { key: "old_price", label: "Old price (₹)", type: "number" },
        { key: "rating", label: "Rating", type: "number" },
        { key: "reviews_count", label: "Reviews count", type: "number" },
        { key: "image_url", label: "Image URL" },
        { key: "display_order", label: "Order", type: "number" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "hotels", label: "Hotels", type: "textarea" },
        { key: "inclusions", label: "Inclusions", type: "list" },
        { key: "exclusions", label: "Exclusions", type: "list" },
        { key: "departure_cities", label: "Departure cities", type: "list" },
        { key: "meta_title", label: "SEO title" },
        { key: "meta_description", label: "SEO description" },
        { key: "is_featured", label: "Featured on homepage", type: "bool" },
        { key: "is_active", label: "Available / visible", type: "bool" },
      ]}
    />
  );
}
