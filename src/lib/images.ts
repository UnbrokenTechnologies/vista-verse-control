import heroKerala from "@/assets/hero-kerala.jpg";
import goa from "@/assets/dest-goa.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import manali from "@/assets/dest-manali.jpg";
import bali from "@/assets/dest-bali.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import thailand from "@/assets/dest-thailand.jpg";

export const heroImage = heroKerala;

const bySlug: Record<string, string> = {
  goa,
  kerala,
  manali,
  bali,
  dubai,
  thailand,
};

/** Falls back to a sensible photo when no image has been uploaded in the admin panel yet. */
export function imageFor(slug: string | null | undefined, uploaded?: string | null) {
  if (uploaded) return uploaded;
  if (!slug) return kerala;
  for (const key of Object.keys(bySlug)) {
    if (slug.includes(key)) return bySlug[key]!;
  }
  return kerala;
}

export const rupees = (value: number | null | undefined) =>
  value == null ? "—" : `₹${Math.round(Number(value)).toLocaleString("en-IN")}`;
