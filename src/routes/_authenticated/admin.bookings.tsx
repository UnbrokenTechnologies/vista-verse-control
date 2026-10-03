import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/bookings")({
  component: () => (
    <CrudTable
      table="bookings" title="Bookings" orderBy="created_at" ascending={false}
      columns={["reference", "customer_name", "customer_phone", "package_title", "travel_date", "amount", "payment_status", "status"]}
      fields={[
        { key: "customer_name", label: "Customer", required: true },
        { key: "customer_phone", label: "Phone", required: true },
        { key: "customer_email", label: "Email" },
        { key: "package_title", label: "Package" },
        { key: "travel_date", label: "Travel date", type: "date" },
        { key: "travellers", label: "Travellers", type: "number" },
        { key: "amount", label: "Amount (₹)", type: "number" },
        { key: "payment_status", label: "Payment", type: "select", options: [{ value: "pending", label: "Pending" }, { value: "partial", label: "Partially paid" }, { value: "paid", label: "Paid" }, { value: "refunded", label: "Refunded" }] },
        { key: "status", label: "Status", type: "select", options: [{ value: "pending", label: "Pending" }, { value: "confirmed", label: "Confirmed" }, { value: "completed", label: "Completed" }, { value: "cancelled", label: "Cancelled" }] },
        { key: "notes", label: "Notes", type: "textarea" },
      ]}
    />
  ),
});
