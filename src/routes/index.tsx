import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PackageCard } from "@/components/site/PackageCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import {
  useBlogPosts,
  useDestinations,
  useHeroSlides,
  useOffers,
  usePackages,
  useStats,
  useTestimonials,
} from "@/lib/cms";
import { heroImage, imageFor, rupees } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Vantora Travels — Curated tour packages across India & beyond" },
      {
        name: "description",
        content:
          "Browse hand-built tour packages for Goa, Kerala, Manali, Bali, Dubai and Thailand. Honest pricing, 24×7 support and free trip planning.",
      },
      { property: "og:title", content: "Vantora Travels — Curated tour packages" },
      {
        property: "og:description",
        content: "Hand-built itineraries for honeymoons, family holidays and group escapes.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: slides } = useHeroSlides();
  const { data: destinations } = useDestinations(true);
  const { data: featured } = usePackages({ featuredOnly: true });
  const { data: offers } = useOffers();
  const { data: stats } = useStats();
  const { data: testimonials } = useTestimonials();
  const { data: posts } = useBlogPosts(3);
  const [active, setActive] = useState(0);

  const slide = slides?.[active] ?? slides?.[0];
  const offer = offers?.[0];

  return (
    <SiteLayout>
      {/* Hero slider */}
      <section className="relative overflow-hidden">
        <div className="relative h-[600px]">
          <img
            src={slide?.image_url ?? heroImage}
            alt={slide?.title ?? "Travel with Vantora"}
            width={1920}
            height={1088}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/70 via-primary/30 to-primary/80" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">
            <p className="mb-4 text-sm tracking-[0.2em] text-primary-foreground/80 uppercase">
              {slide?.subtitle}
            </p>
            <h1 className="max-w-[24ch] text-4xl leading-tight text-balance text-primary-foreground sm:text-6xl">
              {slide?.title ?? "Travel that feels curated, not booked."}
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-pretty text-primary-foreground/85">
              {slide?.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {slide?.button_text && (
                <Link
                  to={slide.button_url ?? "/packages"}
                  className="rounded-full bg-accent px-5 py-3 font-medium text-accent-foreground ring-1 ring-accent/40 transition-transform hover:-translate-y-0.5"
                >
                  {slide.button_text}
                </Link>
              )}
              {slide?.secondary_button_text && (
                <Link
                  to={slide.secondary_button_url ?? "/contact"}
                  className="rounded-full bg-primary-foreground/10 px-5 py-3 font-medium text-primary-foreground ring-1 ring-primary-foreground/40 backdrop-blur-md transition-transform hover:-translate-y-0.5"
                >
                  {slide.secondary_button_text}
                </Link>
              )}
            </div>
            {(slides?.length ?? 0) > 1 && (
              <div className="mt-8 flex gap-2">
                {slides!.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Slide ${index + 1}`}
                    onClick={() => setActive(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === active
                        ? "w-8 bg-accent"
                        : "w-4 bg-primary-foreground/40 hover:bg-primary-foreground/70"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search panel */}
        <div className="relative z-20 mx-auto -mt-24 max-w-6xl px-5 sm:px-8">
          <SearchPanel />
        </div>
      </section>

      {/* Destinations */}
      <section className="mx-auto max-w-7xl px-5 pt-24 pb-16 sm:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Popular destinations</p>
            <h2 className="text-3xl text-balance sm:text-4xl">Where would you like to go?</h2>
          </div>
          <Link to="/destinations" className="hidden text-sm text-primary hover:underline sm:inline">
            View all destinations
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {(destinations ?? []).slice(0, 4).map((dest) => (
            <Link
              key={dest.id}
              to="/destinations/$slug"
              params={{ slug: dest.slug }}
              className="group relative aspect-3/4 overflow-hidden rounded-2xl"
            >
              <img
                src={imageFor(dest.slug, dest.image_url)}
                alt={dest.name}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/85 via-primary/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground">
                <p className="text-[11px] tracking-wider text-primary-foreground/70 uppercase">
                  {dest.destination_type}
                </p>
                <p className="font-display text-xl">{dest.name}</p>
                <p className="text-sm text-primary-foreground/80">
                  from <span className="font-medium text-accent">{rupees(dest.starting_price)}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured packages */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-8">
          <p className="eyebrow mb-2">Featured packages</p>
          <h2 className="text-3xl text-balance sm:text-4xl">Ready-to-book escapes, priced upfront</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {(featured ?? []).slice(0, 3).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Offer band */}
      {offer && (
        <section className="relative overflow-hidden bg-primary">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(60% 80% at 20% 10%, oklch(0.53 0.058 196) 0%, transparent 60%), radial-gradient(50% 70% at 90% 90%, oklch(0.762 0.105 62) 0%, transparent 55%)",
            }}
          />
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center">
            <div>
              <p className="eyebrow mb-2">Limited offer</p>
              <h2 className="text-3xl text-balance text-primary-foreground sm:text-4xl">{offer.title}</h2>
              <p className="mt-3 max-w-[48ch] text-sm text-pretty text-primary-foreground/80">
                {offer.description}
              </p>
            </div>
            <Link
              to="/offers"
              className="shrink-0 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground ring-1 ring-accent/40 transition-transform hover:-translate-y-0.5"
            >
              Claim this offer
            </Link>
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-3">
          <div>
            <p className="eyebrow mb-2">Why travel with us</p>
            <h2 className="text-3xl text-balance">12 years, one promise — trips that go to plan</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:col-span-2">
            {(stats ?? []).map((stat) => (
              <div key={stat.id} className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
                <p className="font-display text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <p className="eyebrow mb-8">What travellers say</p>
        <div className="grid gap-6 md:grid-cols-3">
          {(testimonials ?? []).map((item) => (
            <figure key={item.id} className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
              <p className="text-sm leading-relaxed text-pretty text-foreground/70">“{item.quote}”</p>
              <figcaption className="mt-4">
                <p className="text-sm font-medium">{item.author_name}</p>
                <p className="text-[11px] text-foreground/50">{item.trip_name}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Latest blogs */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-2">Travel journal</p>
            <h2 className="text-3xl text-balance">Guides from our travel desk</h2>
          </div>
          <Link to="/blog" className="hidden text-sm text-primary hover:underline sm:inline">
            Read the blog
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {(posts ?? []).map((post) => (
            <article key={post.id} className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
              <h3 className="font-display text-lg text-balance">{post.title}</h3>
              <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-8 rounded-3xl bg-primary/5 p-8 ring-1 ring-primary/10 sm:p-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl text-balance">Not sure where to start? Let's plan it together.</h2>
            <p className="mt-3 max-w-[48ch] text-sm text-pretty text-foreground/60">
              Tell us your dates and budget — a travel expert replies within 2 hours.
            </p>
          </div>
          <EnquiryForm compact />
        </div>
      </section>
    </SiteLayout>
  );
}

function SearchPanel() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const { data: destinations } = useDestinations();
  const field = "w-full rounded-xl bg-card/60 px-3 py-2.5 text-sm ring-1 ring-primary/15 outline-none";

  return (
    <div className="panel p-5 shadow-panel sm:p-6">
      <p className="mb-4 text-xs font-medium tracking-[0.15em] text-primary uppercase">Find your trip</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label className="mb-1.5 block text-[11px] tracking-wider text-foreground/50 uppercase">
            Destination
          </label>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={field}>
            <option value="">Anywhere</option>
            {(destinations ?? []).map((dest) => (
              <option key={dest.id} value={dest.slug}>
                {dest.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-[11px] tracking-wider text-foreground/50 uppercase">
            Travel date
          </label>
          <input type="date" className={field} />
        </div>
        <div>
          <label className="mb-1.5 block text-[11px] tracking-wider text-foreground/50 uppercase">
            Budget (₹)
          </label>
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
            <option value="">Any budget</option>
            <option value="25000">Up to ₹25,000</option>
            <option value="50000">Up to ₹50,000</option>
            <option value="100000">Up to ₹1,00,000</option>
          </select>
        </div>
        <div className="flex items-end">
          <Link
            to="/packages"
            search={{
              destination: destination || undefined,
              maxPrice: budget ? Number(budget) : undefined,
            }}
            className="w-full rounded-xl bg-primary px-3 py-2.5 text-center text-sm font-medium text-primary-foreground ring-1 ring-primary/40 transition-transform hover:-translate-y-0.5"
          >
            Search
          </Link>
        </div>
      </div>
    </div>
  );
}
