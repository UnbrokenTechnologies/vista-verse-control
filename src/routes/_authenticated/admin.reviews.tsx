import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/reviews")({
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
