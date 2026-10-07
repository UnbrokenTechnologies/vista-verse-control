import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/hero")({
  head: () => ({ meta: [{ title: "Hero — Vantora Travels Admin" }, { name: "description", content: "Manage hero for Vantora Travels." }, { property: "og:title", content: "Hero — Vantora Travels Admin" }, { property: "og:description", content: "Manage hero for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="hero_slides" title="Hero slider"
      columns={["title", "subtitle", "display_order", "is_active"]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "subtitle", label: "Subtitle" },
        { key: "image_url", label: "Image URL (leave empty for default)" },
        { key: "display_order", label: "Order", type: "number" },
        { key: "button_text", label: "Button text" },
        { key: "button_url", label: "Button link" },
        { key: "secondary_button_text", label: "Second button text" },
        { key: "secondary_button_url", label: "Second button link" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "is_active", label: "Active", type: "bool" },
      ]}
    />
  ),
});
