import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/menu")({
  component: () => (
    <CrudTable
      table="nav_items" title="Website menu"
      columns={["label", "url", "display_order", "is_active"]}
      fields={[
        { key: "label", label: "Label", required: true },
        { key: "url", label: "Link (e.g. /packages)", required: true },
        { key: "display_order", label: "Order", type: "number" },
        { key: "is_active", label: "Visible", type: "bool" },
      ]}
    />
  ),
});
