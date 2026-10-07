import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/enquiries")({
  head: () => ({ meta: [{ title: "Enquiries — Vantora Travels Admin" }, { name: "description", content: "Manage enquiries for Vantora Travels." }, { property: "og:title", content: "Enquiries — Vantora Travels Admin" }, { property: "og:description", content: "Manage enquiries for Vantora Travels." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <CrudTable
      table="enquiries" title="Enquiries" orderBy="created_at" ascending={false} canCreate={false}
      columns={["name", "phone", "destination", "travel_date", "travellers", "budget", "status"]}
      fields={[
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "destination", label: "Destination" },
        { key: "travel_date", label: "Travel date", type: "date" },
        { key: "travellers", label: "Travellers", type: "number" },
        { key: "budget", label: "Budget" },
        { key: "status", label: "Status", type: "select", options: [{ value: "new", label: "New" }, { value: "contacted", label: "Contacted" }, { value: "quoted", label: "Quoted" }, { value: "converted", label: "Converted" }, { value: "lost", label: "Lost" }] },
        { key: "message", label: "Message", type: "textarea" },
        { key: "admin_notes", label: "Internal notes", type: "textarea" },
      ]}
    />
  ),
});
