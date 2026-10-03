import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/messages")({
  component: () => (
    <CrudTable
      table="contact_messages" title="Contact messages" orderBy="created_at" ascending={false} canCreate={false}
      columns={["name", "phone", "email", "subject", "is_read"]}
      fields={[
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "subject", label: "Subject" },
        { key: "message", label: "Message", type: "textarea" },
        { key: "is_read", label: "Read", type: "bool" },
      ]}
    />
  ),
});
