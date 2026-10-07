import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useDestinations } from "@/lib/cms";
import { imageFor, rupees } from "@/lib/images";

export const Route = createFileRoute("/destinations/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Destinations we plan trips to — Vantora Travels" },
      {
        name: "description",
        content:
          "Goa, Kerala, Manali, Bali, Dubai, Thailand and more — best time to visit, ideal duration and starting prices.",
      },
      { property: "og:title", content: "Destinations — Vantora Travels" },
      {
        property: "og:description",
        content: "Best time to visit, ideal duration and starting prices for every destination we cover.",
      },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const { data: destinations, isLoading } = useDestinations();

  return (
    <SiteLayout>
      <section className="border-b border-primary/10 bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="eyebrow mb-2">Destinations</p>
          <h1 className="text-4xl text-balance">Pick a place, we'll handle the rest</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        {isLoading ? (
          <p className="text-sm text-foreground/50">Loading destinations…</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(destinations ?? []).map((dest) => (
              <Link
                key={dest.id}
                to="/destinations/$slug"
                params={{ slug: dest.slug }}
                className="group overflow-hidden rounded-2xl bg-card ring-1 ring-black/5 transition-transform hover:-translate-y-1"
              >
                <img
                  src={imageFor(dest.slug, dest.image_url)}
                  alt={dest.name}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-xl">{dest.name}</p>
                    <p className="text-sm text-foreground/60">
                      from <span className="font-medium text-primary">{rupees(dest.starting_price)}</span>
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-foreground/60">{dest.short_description}</p>
                  <p className="mt-3 text-[11px] tracking-wider text-foreground/45 uppercase">
                    {dest.ideal_duration} · best {dest.best_time}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
