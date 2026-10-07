import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/destinations")({
  head: () => ({ meta: [{ title: "Destinations — Vantora Travels Admin" }, { name: "description", content: "Manage destinations for Vantora Travels." }, { property: "og:title", content: "Destinations — Vantora Travels Admin" }, { property: "og:description", content: "Manage destinations for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="destinations" title="Destinations"
      columns={["name", "country", "starting_price", "is_featured", "is_active"]}
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "slug", label: "Slug (URL)", required: true },
        { key: "country", label: "Country" },
        { key: "state", label: "State" },
        { key: "destination_type", label: "Type (Beach, Hill Station…)" },
        { key: "starting_price", label: "Starting price (₹)", type: "number" },
        { key: "best_time", label: "Best time to visit" },
        { key: "ideal_duration", label: "Ideal duration" },
        { key: "popular_for", label: "Popular for" },
        { key: "image_url", label: "Thumbnail image URL" },
        { key: "banner_url", label: "Banner image URL" },
        { key: "display_order", label: "Order", type: "number" },
        { key: "short_description", label: "Short description", type: "textarea" },
        { key: "description", label: "Detailed description", type: "textarea" },
        { key: "travel_tips", label: "Travel tips", type: "textarea" },
        { key: "meta_title", label: "SEO title" },
        { key: "meta_description", label: "SEO description" },
        { key: "is_featured", label: "Featured on homepage", type: "bool" },
        { key: "is_active", label: "Visible on website", type: "bool" },
      ]}
    />
  ),
});
