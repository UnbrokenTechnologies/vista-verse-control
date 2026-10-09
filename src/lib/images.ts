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

/** Images uploaded in the admin panel are stored as company-assets paths; external ones are plain URLs. */
export function storageImage(value?: string | null) {
  if (!value) return null;
  if (/^https?:\/\//.test(value)) return value;
  return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/company-assets/${value.replace(/^\/+/, "")}`;
}

/** Falls back to a sensible photo when no image has been uploaded in the admin panel yet. */
export function imageFor(slug: string | null | undefined, uploaded?: string | null) {
  const resolved = storageImage(uploaded);
  if (resolved) return resolved;
  if (!slug) return kerala;
  for (const key of Object.keys(bySlug)) {
    if (slug.includes(key)) return bySlug[key]!;
  }
  return kerala;
}

export const rupees = (value: number | null | undefined) =>
  value == null ? "—" : `₹${Math.round(Number(value)).toLocaleString("en-IN")}`;
