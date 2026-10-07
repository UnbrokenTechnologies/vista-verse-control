import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/reviews")({
  head: () => ({ meta: [{ title: "Reviews — Vantora Travels Admin" }, { name: "description", content: "Manage reviews for Vantora Travels." }, { property: "og:title", content: "Reviews — Vantora Travels Admin" }, { property: "og:description", content: "Manage reviews for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="testimonials" title="Reviews" orderBy="created_at" ascending={false}
      columns={["author_name", "trip_name", "rating", "is_approved"]}
      fields={[
        { key: "author_name", label: "Name", required: true },
        { key: "trip_name", label: "Trip" },
        { key: "rating", label: "Rating (1-5)", type: "number" },
        { key: "quote", label: "Review", type: "textarea" },
        { key: "is_approved", label: "Approved (shown on website)", type: "bool" },
      ]}
    />
  ),
});
