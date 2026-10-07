import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useOffers } from "@/lib/cms";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Holiday offers & discount codes — Vantora Travels" },
      { name: "description", content: "Current holiday deals, early-bird discounts and coupon codes on tour packages." },
      { property: "og:title", content: "Holiday offers — Vantora Travels" },
      { property: "og:description", content: "Current holiday deals and coupon codes on tour packages." },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { data: offers } = useOffers();
  return (
    <SiteLayout>
      <section className="border-b border-primary/10 bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="eyebrow mb-2">Offers</p>
          <h1 className="text-4xl text-balance">Deals worth packing for</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
        {(offers ?? []).map((offer) => (
          <article key={offer.id} className="rounded-3xl bg-primary p-8 text-primary-foreground">
            <p className="eyebrow mb-3">{offer.discount_text}</p>
            <h2 className="text-2xl text-balance">{offer.title}</h2>
            <p className="mt-2 text-sm text-primary-foreground/75">{offer.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {offer.code && (
                <span className="rounded-full border border-dashed border-accent px-4 py-2 font-mono text-sm text-accent">
                  {offer.code}
                </span>
              )}
              {offer.valid_till && (
                <span className="text-xs text-primary-foreground/60">
                  Valid till {new Date(offer.valid_till).toLocaleDateString("en-IN")}
                </span>
              )}
            </div>
            <Link to="/packages" className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground">
              Browse packages
            </Link>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
