import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

type Props = {
  packageId?: string | undefined;
  destination?: string | undefined;
  compact?: boolean | undefined;
};

export function EnquiryForm({ packageId, destination, compact }: Props) {
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setPending(true);
    const { error } = await supabase.from("enquiries").insert({
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? "") || null,
      phone: String(values.get("phone") ?? ""),
      destination: destination ?? (String(values.get("destination") ?? "") || null),
      package_id: packageId ?? null,
      travel_date: String(values.get("travel_date") ?? "") || null,
      travellers: values.get("travellers") ? Number(values.get("travellers")) : null,
      budget: String(values.get("budget") ?? "") || null,
      message: String(values.get("message") ?? "") || null,
    });
    setPending(false);
    if (error) {
      toast.error("We couldn't send that. Please try again.");
      return;
    }
    toast.success("Thanks! A travel expert will call you shortly.");
    form.reset();
  }

  const field =
    "w-full rounded-xl bg-card px-3 py-2.5 text-sm ring-1 ring-primary/15 outline-none focus:ring-2 focus:ring-ring";

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <input name="name" required placeholder="Your name" className={field} />
      <input name="phone" required placeholder="Phone number" className={field} />
      <input name="email" type="email" placeholder="Email (optional)" className={field} />
      {!destination && <input name="destination" placeholder="Destination" className={field} />}
      <input name="travel_date" type="date" className={field} />
      <input name="travellers" type="number" min={1} placeholder="Travellers" className={field} />
      {!compact && <input name="budget" placeholder="Budget per person" className={field} />}
      {!compact && (
        <textarea
          name="message"
          rows={3}
          placeholder="Tell us what you have in mind"
          className={`${field} sm:col-span-2`}
        />
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground ring-1 ring-primary/40 transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
