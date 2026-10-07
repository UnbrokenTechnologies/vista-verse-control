import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PackageCard } from "@/components/site/PackageCard";
import { useCategories, useDestinations, usePackages } from "@/lib/cms";

type PackageSearch = {
  category?: string | undefined;
  destination?: string | undefined;
  maxPrice?: number | undefined;
  q?: string | undefined;
};

export const Route = createFileRoute("/packages/")({
  validateSearch: (search: Record<string, unknown>): PackageSearch => ({
    category: typeof search["category"] === "string" ? search["category"] : undefined,
    destination: typeof search["destination"] === "string" ? search["destination"] : undefined,
    maxPrice: search["maxPrice"] ? Number(search["maxPrice"]) : undefined,
    q: typeof search["q"] === "string" ? search["q"] : undefined,
  }),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Tour packages — Vantora Travels" },
      {
        name: "description",
        content:
          "Browse domestic and international tour packages with upfront pricing, inclusions and day-by-day itineraries.",
      },
      { property: "og:title", content: "Tour packages — Vantora Travels" },
      {
        property: "og:description",
        content: "Domestic, international, honeymoon and adventure tour packages with upfront pricing.",
      },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const search = Route.useSearch();
  const { data: categories } = useCategories();
  const { data: destinations } = useDestinations();
  const { data: packages, isLoading } = usePackages({
    categorySlug: search["category"],
    destinationSlug: search.destination,
    maxPrice: search.maxPrice,
    search: search.q,
  });

  return (
    <SiteLayout>
      <section className="border-b border-primary/10 bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="eyebrow mb-2">Tour packages</p>
          <h1 className="text-4xl text-balance">Every trip, priced upfront</h1>
          <p className="mt-3 max-w-[56ch] text-sm text-pretty text-foreground/60">
            Filter by category or destination. Every package can be customised for dates, hotels and meals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          <FilterChip to={{ category: undefined }} active={!search["category"]} label="All packages" />
          {(categories ?? []).map((cat) => (
            <FilterChip
              key={cat.id}
              to={{ category: cat.slug }}
              active={search["category"] === cat.slug}
              label={cat.name}
            />
          ))}
        </div>

        {search.destination && (
          <p className="mb-6 text-sm text-foreground/60">
            Showing trips to{" "}
            <span className="font-medium text-primary">
              {destinations?.find((d) => d.slug === search.destination)?.name ?? search.destination}
            </span>{" "}
            ·{" "}
            <Link to="/packages" className="text-primary underline">
              clear
            </Link>
          </p>
        )}

        {isLoading ? (
          <p className="text-sm text-foreground/50">Loading packages…</p>
        ) : (packages ?? []).length === 0 ? (
          <p className="text-sm text-foreground/60">
            No packages match those filters yet. Try another category or{" "}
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
    </SiteLayout>
  );
}

function FilterChip({
  to,
  active,
  label,
}: {
  to: Partial<PackageSearch>;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      to="/packages"
      search={(prev) => ({ ...prev, ...to })}
      className={`rounded-full px-4 py-2 text-sm transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground/70 ring-1 ring-primary/15 hover:text-primary"
      }`}
    >
      {label}
    </Link>
  );
}
