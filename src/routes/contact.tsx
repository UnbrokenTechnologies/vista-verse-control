import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useSiteSettings } from "@/lib/cms";
import { validMapEmbed } from "@/components/site/CompanyBrand";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
  const savedAddress = [s?.address, s?.city, s?.state, s?.postal_code, s?.country].filter(Boolean).join(", ");
  const configuredMap = validMapEmbed(s?.map_embed_url);
  const mapUrl = configuredMap || (savedAddress ? `https://www.google.com/maps?q=${encodeURIComponent(savedAddress)}&output=embed` : null);
  const directionsUrl = s?.map_link?.startsWith("https://")
    ? s.map_link
    : savedAddress
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(savedAddress)}`
      : null;
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow mb-2">Plan my trip</p>
          <h1 className="text-4xl text-balance">Tell us where, we'll handle how.</h1>
          <dl className="mt-8 space-y-4 text-sm">
            {[
              ["Helpline", s?.helpline],
              ["Secondary phone", s?.secondary_phone],
              ["WhatsApp", s?.whatsapp],
              ["Email", s?.email],
              ["Secondary email", s?.secondary_email],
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
          {directionsUrl && <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-primary underline">Get directions</a>}
          {mapUrl && <iframe title={`Map showing ${savedAddress || "company office location"}`} src={mapUrl} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="mt-6 h-72 w-full rounded-md border border-border" />}
        </div>
        <div className="rounded-3xl bg-card p-8 ring-1 ring-black/5">
          <EnquiryForm />
        </div>
      </section>
    </SiteLayout>
  );
}
