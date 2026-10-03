import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/faqs")({
  component: () => (
    <CrudTable
      table="faqs" title="FAQs"
      columns={["question", "display_order", "is_active"]}
      fields={[
        { key: "question", label: "Question", required: true },
        { key: "display_order", label: "Order", type: "number" },
        { key: "answer", label: "Answer", type: "textarea" },
        { key: "is_active", label: "Active", type: "bool" },
      ]}
    />
  ),
});
