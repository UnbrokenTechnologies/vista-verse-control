import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { imageFor, rupees } from "@/lib/images";

export type PackageRow = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  image_url: string | null;
  days: number;
  nights: number;
  price: number;
  old_price: number | null;
  rating: number;
  inclusions: string[];
  categories?: { name: string; slug: string } | null;
  destinations?: { name: string; slug: string } | null;
};

export function PackageCard({ pkg }: { pkg: PackageRow }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-card ring-1 ring-black/5 transition-transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={imageFor(pkg.destinations?.slug ?? pkg.slug, pkg.image_url)}
          alt={pkg.title}
          loading="lazy"
          className="aspect-16/10 w-full object-cover"
        />
        {pkg.categories?.name && (
          <span className="absolute top-3 left-3 rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium text-primary backdrop-blur-md">
            {pkg.categories.name}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-foreground/50">
          <span>
            {pkg.destinations?.name ? `${pkg.destinations.name} · ` : ""}
            {pkg.days}D / {pkg.nights}N
          </span>
          <span className="flex items-center gap-1">
            {Number(pkg.rating).toFixed(1)} <Star className="size-3 fill-accent text-accent" />
          </span>
        </div>
        <h3 className="font-display text-xl">{pkg.title}</h3>
        <p className="mt-1 text-sm text-foreground/60">{pkg.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-foreground/60">
          {pkg.inclusions.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full px-2.5 py-1 ring-1 ring-primary/15">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-end justify-between border-t border-primary/10 pt-4">
          <div>
            <p className="text-[11px] text-foreground/50">per person</p>
            <p className="font-display text-2xl">{rupees(pkg.price)}</p>
          </div>
          <Link
            to="/packages/$slug"
            params={{ slug: pkg.slug }}
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground ring-1 ring-accent/40 hover:bg-accent/90"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
