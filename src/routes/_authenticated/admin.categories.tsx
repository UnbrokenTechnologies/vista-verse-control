import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/categories")({
  head: () => ({ meta: [{ title: "Categories — Vantora Travels Admin" }, { name: "description", content: "Manage categories for Vantora Travels." }, { property: "og:title", content: "Categories — Vantora Travels Admin" }, { property: "og:description", content: "Manage categories for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="categories" title="Package categories"
      columns={["name", "slug", "display_order", "is_active"]}
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "slug", label: "Slug (URL)", required: true },
        { key: "description", label: "Description", type: "textarea" },
        { key: "image_url", label: "Image URL" },
        { key: "display_order", label: "Order", type: "number" },
        { key: "is_active", label: "Active", type: "bool" },
      ]}
    />
  ),
});
