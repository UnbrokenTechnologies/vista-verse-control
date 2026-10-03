import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  component: () => (
    <CrudTable
      table="site_settings"
      title="Company & website settings"
      orderBy="updated_at"
      canCreate={false}
      columns={["company_name", "helpline", "email", "topbar_enabled"]}
      fields={[
        { key: "company_name", label: "Company name", required: true },
        { key: "tagline", label: "Tagline" },
        { key: "helpline", label: "Helpline number" },
        { key: "whatsapp", label: "WhatsApp number" },
        { key: "email", label: "Email" },
        { key: "office_hours", label: "Office hours" },
        { key: "topbar_message", label: "Top bar message" },
        { key: "address", label: "Address", type: "textarea" },
        { key: "footer_about", label: "Footer / about text", type: "textarea" },
        { key: "topbar_enabled", label: "Show top bar", type: "bool" },
      ]}
    />
  ),
});
