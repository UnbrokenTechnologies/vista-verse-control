import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PackageCard } from "@/components/site/PackageCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useDestination, useFaqs, usePackages } from "@/lib/cms";
import { imageFor, rupees } from "@/lib/images";

export const Route = createFileRoute("/destinations/$slug")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Destination guide — Vantora Travels" },
      {
        name: "description",
        content: "Overview, best time to visit, travel tips and available tour packages for this destination.",
      },
      { property: "og:title", content: "Destination guide — Vantora Travels" },
      {
        property: "og:description",
        content: "Overview, best time to visit, travel tips and available tour packages.",
      },
    ],
  }),
  component: DestinationDetail,
});

function DestinationDetail() {
  const { slug } = Route.useParams();
  const { data: dest, isLoading } = useDestination(slug);
  const { data: packages } = usePackages({ destinationSlug: slug });
  const { data: faqs } = useFaqs();

  if (isLoading) {
    return (
      <SiteLayout>
        <p className="mx-auto max-w-7xl px-5 py-20 text-sm text-foreground/50">Loading destination…</p>
      </SiteLayout>
    );
  }

  if (!dest) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-5 py-20">
          <h1 className="text-3xl">Destination not found</h1>
          <Link to="/destinations" className="mt-4 inline-block text-sm text-primary underline">
            See all destinations
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="relative h-[420px]">
        <img
          src={imageFor(dest.slug, dest.banner_url ?? dest.image_url)}
          alt={dest.name}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/35 to-primary/40" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 sm:px-8">
          <p className="eyebrow mb-2">
            {dest.destination_type} · {dest.country}
          </p>
          <h1 className="text-4xl text-balance text-primary-foreground">{dest.name}</h1>
          <p className="mt-2 max-w-[52ch] text-sm text-primary-foreground/80">{dest.short_description}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl">Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-foreground/70">{dest.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Fact label="Starting price" value={rupees(dest.starting_price)} />
            <Fact label="Best time to visit" value={dest.best_time} />
            <Fact label="Ideal duration" value={dest.ideal_duration} />
            <Fact label="Popular for" value={dest.popular_for} />
          </div>
          {dest.travel_tips && (
            <div className="rounded-2xl bg-primary/5 p-5 ring-1 ring-primary/10">
              <h3 className="font-display text-lg">Travel tips</h3>
              <p className="mt-2 text-sm text-foreground/70">{dest.travel_tips}</p>
            </div>
          )}
        </div>
        <aside className="h-fit rounded-3xl bg-card p-6 ring-1 ring-black/5 lg:sticky lg:top-24">
          <h3 className="font-display text-xl">Plan a {dest.name} trip</h3>
          <p className="mt-1 mb-4 text-sm text-foreground/60">
            Share your dates and we'll send a tailored itinerary.
          </p>
          <EnquiryForm destination={dest.name} compact />
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <h2 className="mb-6 text-2xl">Packages in {dest.name}</h2>
        {(packages ?? []).length === 0 ? (
          <p className="text-sm text-foreground/60">
            No packages listed yet —{" "}
            <Link to="/contact" className="text-primary underline">
              ask us for a custom trip
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {(packages ?? []).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}
      </section>

      {(faqs ?? []).length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <h2 className="mb-6 text-2xl">Good to know</h2>
          <div className="space-y-3">
            {(faqs ?? []).map((faq) => (
              <details key={faq.id} className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
                <summary className="cursor-pointer font-medium">{faq.question}</summary>
                <p className="mt-2 text-sm text-foreground/65">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function Fact({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
      <p className="text-[11px] tracking-wider text-foreground/45 uppercase">{label}</p>
      <p className="mt-1 text-sm font-medium">{value ?? "—"}</p>
    </div>
  );
}
