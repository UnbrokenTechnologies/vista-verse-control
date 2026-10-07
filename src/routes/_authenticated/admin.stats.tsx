import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/stats")({
  head: () => ({ meta: [{ title: "Stats — Vantora Travels Admin" }, { name: "description", content: "Manage stats for Vantora Travels." }, { property: "og:title", content: "Stats — Vantora Travels Admin" }, { property: "og:description", content: "Manage stats for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="stats" title="Homepage statistics"
      columns={["value", "label", "display_order"]}
      fields={[
        { key: "value", label: "Value (e.g. 28,000+)", required: true },
        { key: "label", label: "Label", required: true },
        { key: "display_order", label: "Order", type: "number" },
      ]}
    />
  ),
});
