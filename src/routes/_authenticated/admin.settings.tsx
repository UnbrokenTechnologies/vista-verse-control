import { createFileRoute } from "@tanstack/react-router";
import { CompanySettings } from "@/components/admin/CompanySettings";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  head: () => ({ meta: [
    { title: "Company settings — Vantora Travels Admin" },
    { name: "description", content: "Manage company branding, contacts, location and business registration." },
    { property: "og:title", content: "Company settings — Vantora Travels Admin" },
    { property: "og:description", content: "Company branding and business details." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: CompanySettings,
});
