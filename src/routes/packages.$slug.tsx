import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Star, X } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { usePackage } from "@/lib/cms";
import { imageFor, rupees } from "@/lib/images";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/packages/$slug")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Tour package details — Vantora Travels" },
      {
        name: "description",
        content: "Day-by-day itinerary, inclusions, hotels and pricing for this tour package.",
      },
      { property: "og:title", content: "Tour package details — Vantora Travels" },
      {
        property: "og:description",
        content: "Day-by-day itinerary, inclusions, hotels and pricing for this tour package.",
      },
    ],
  }),
  component: PackageDetail,
});

function PackageDetail() {
  const { slug } = Route.useParams();
  const { data: pkg, isLoading } = usePackage(slug);
  const [booking, setBooking] = useState(false);

  if (isLoading) {
    return (
      <SiteLayout>
        <p className="mx-auto max-w-7xl px-5 py-20 text-sm text-foreground/50">Loading package…</p>
      </SiteLayout>
    );
  }

  if (!pkg) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-5 py-20">
          <h1 className="text-3xl">Package not found</h1>
          <Link to="/packages" className="mt-4 inline-block text-sm text-primary underline">
            Browse all packages
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const itinerary = [...(pkg.itinerary_days ?? [])].sort((a, b) => a.day_number - b.day_number);

  return (
    <SiteLayout>
      <section className="relative h-[420px]">
        <img
          src={imageFor(pkg.destinations?.slug ?? pkg.slug, pkg.image_url)}
          alt={pkg.title}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/40 to-primary/40" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 sm:px-8">
          <p className="eyebrow mb-2">{pkg.categories?.name}</p>
          <h1 className="max-w-[28ch] text-4xl text-balance text-primary-foreground">{pkg.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-sm text-primary-foreground/80">
            <span>
              {pkg.days}D / {pkg.nights}N
            </span>
            {pkg.destinations?.name && <span>{pkg.destinations.name}</span>}
            <span className="flex items-center gap-1">
              {Number(pkg.rating).toFixed(1)} <Star className="size-3.5 fill-accent text-accent" /> (
              {pkg.reviews_count} reviews)
            </span>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="text-2xl">About this trip</h2>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-foreground/70">{pkg.description}</p>
            {pkg.hotels && (
              <p className="mt-4 text-sm text-foreground/60">
                <span className="font-medium text-foreground">Stays: </span>
                {pkg.hotels}
              </p>
            )}
            {pkg.departure_cities.length > 0 && (
              <p className="mt-2 text-sm text-foreground/60">
                <span className="font-medium text-foreground">Departure cities: </span>
                {pkg.departure_cities.join(", ")}
              </p>
            )}
          </div>

          {itinerary.length > 0 && (
            <div>
              <h2 className="text-2xl">Day-by-day itinerary</h2>
              <ol className="mt-4 space-y-4">
                {itinerary.map((day) => (
                  <li key={day.id} className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
                    <p className="text-[11px] tracking-wider text-accent uppercase">Day {day.day_number}</p>
                    <p className="font-display text-lg">{day.title}</p>
                    <p className="mt-1 text-sm text-foreground/60">{day.details}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
              <h3 className="font-display text-lg">Inclusions</h3>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-card p-5 ring-1 ring-black/5">
              <h3 className="font-display text-lg">Exclusions</h3>
              <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                {pkg.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <X className="mt-0.5 size-4 text-destructive" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-3xl bg-card p-6 ring-1 ring-black/5">
            <p className="text-[11px] text-foreground/50">per person</p>
            <p className="font-display text-3xl">
              {rupees(pkg.price)}{" "}
              {pkg.old_price && (
                <span className="text-base text-foreground/40 line-through">{rupees(pkg.old_price)}</span>
              )}
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setBooking(false)}
                className={`flex-1 rounded-full px-4 py-2 text-sm ${!booking ? "bg-primary text-primary-foreground" : "ring-1 ring-primary/20"}`}
              >
                Enquire
              </button>
              <button
                type="button"
                onClick={() => setBooking(true)}
                className={`flex-1 rounded-full px-4 py-2 text-sm ${booking ? "bg-accent text-accent-foreground" : "ring-1 ring-primary/20"}`}
              >
                Book now
              </button>
            </div>
            <div className="mt-5">
              {booking ? (
                <BookingForm
                  packageId={pkg.id}
                  packageTitle={pkg.title}
                  price={Number(pkg.price)}
                />
              ) : (
                <EnquiryForm packageId={pkg.id} destination={pkg.destinations?.name} compact />
              )}
            </div>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}

function BookingForm({
  packageId,
  packageTitle,
  price,
}: {
  packageId: string;
  packageTitle: string;
  price: number;
}) {
  const [pending, setPending] = useState(false);
  const field =
    "w-full rounded-xl bg-background px-3 py-2.5 text-sm ring-1 ring-primary/15 outline-none focus:ring-2 focus:ring-ring";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const travellers = Number(values.get("travellers") ?? 1);
    setPending(true);
    const { error } = await supabase.from("bookings").insert({
      customer_name: String(values.get("customer_name") ?? ""),
      customer_phone: String(values.get("customer_phone") ?? ""),
      customer_email: String(values.get("customer_email") ?? "") || null,
      package_id: packageId,
      package_title: packageTitle,
      travel_date: String(values.get("travel_date") ?? "") || null,
      travellers,
      amount: price * travellers,
      status: "pending",
    });
    setPending(false);
    if (error) {
      toast.error("We couldn't submit that booking. Please try again.");
      return;
    }
    toast.success("Booking request received — we'll confirm by phone shortly.");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="customer_name" required placeholder="Full name" className={field} />
      <input name="customer_phone" required placeholder="Phone number" className={field} />
      <input name="customer_email" type="email" placeholder="Email (optional)" className={field} />
      <input name="travel_date" type="date" className={field} />
      <input name="travellers" type="number" min={1} defaultValue={2} className={field} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground ring-1 ring-accent/40 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Request booking"}
      </button>
      <p className="text-[11px] text-foreground/50">
        No payment now — our team confirms availability and final pricing first.
      </p>
    </form>
  );
}
