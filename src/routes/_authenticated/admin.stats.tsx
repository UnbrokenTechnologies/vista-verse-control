import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/stats")({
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
