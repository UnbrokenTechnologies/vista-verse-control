import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/faqs")({
  head: () => ({ meta: [{ title: "Faqs — Vantora Travels Admin" }, { name: "description", content: "Manage faqs for Vantora Travels." }, { property: "og:title", content: "Faqs — Vantora Travels Admin" }, { property: "og:description", content: "Manage faqs for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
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
