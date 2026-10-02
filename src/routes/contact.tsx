import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useSiteSettings } from "@/lib/cms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us & plan your trip — Vantora Travels" },
      { name: "description", content: "Call, WhatsApp or send an enquiry — a travel expert replies within 2 hours." },
      { property: "og:title", content: "Plan your trip — Vantora Travels" },
      { property: "og:description", content: "Send an enquiry and a travel expert replies within 2 hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { data: s } = useSiteSettings();
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow mb-2">Plan my trip</p>
          <h1 className="text-4xl text-balance">Tell us where, we'll handle how.</h1>
          <dl className="mt-8 space-y-4 text-sm">
            {[
              ["Helpline", s?.helpline],
              ["WhatsApp", s?.whatsapp],
              ["Email", s?.email],
              ["Office", s?.address],
              ["Hours", s?.office_hours],
            ].map(([k, v]) =>
              v ? (
                <div key={k}>
                  <dt className="text-[11px] tracking-wider text-foreground/45 uppercase">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </div>
        <div className="rounded-3xl bg-card p-8 ring-1 ring-black/5">
          <EnquiryForm />
        </div>
      </section>
    </SiteLayout>
  );
}
