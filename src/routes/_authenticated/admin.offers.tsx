import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/offers")({
  head: () => ({ meta: [{ title: "Offers — Vantora Travels Admin" }, { name: "description", content: "Manage offers for Vantora Travels." }, { property: "og:title", content: "Offers — Vantora Travels Admin" }, { property: "og:description", content: "Manage offers for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="offers" title="Offers"
      columns={["title", "code", "discount_text", "valid_till", "is_active"]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "discount_text", label: "Discount label" },
        { key: "code", label: "Coupon code" },
        { key: "valid_till", label: "Valid till", type: "date" },
        { key: "display_order", label: "Order", type: "number" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "is_active", label: "Active", type: "bool" },
      ]}
    />
  ),
});
