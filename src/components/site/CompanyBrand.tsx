import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useSiteSettings } from "@/lib/cms";
import { supabase } from "@/integrations/supabase/client";

export function useCompanyAsset(value?: string | null) {
  return useQuery({
    queryKey: ["company_asset", value],
    enabled: Boolean(value),
    staleTime: 30 * 60 * 1000,
    refetchInterval: 30 * 60 * 1000,
    queryFn: async () => {
      if (!value) return null;
      if (value.startsWith("https://")) return value;
      const { data, error } = await supabase.storage.from("company-assets").createSignedUrl(value, 3600);
      if (error) throw error;
      return data.signedUrl;
    },
  });
}

export function CompanyBrand({ inverse = false, admin = false }: { inverse?: boolean; admin?: boolean }) {
  const { data: settings } = useSiteSettings();
  const { data: logo } = useCompanyAsset(settings?.logo_url);
  const name = settings?.company_name || "Vantora Travels";
  return (
    <Link to="/" className={`flex min-w-0 items-center gap-3 ${inverse ? "text-primary-foreground" : "text-foreground"}`}>
      {logo ? <img src={logo} alt={`${name} logo`} className="h-10 w-12 shrink-0 object-contain" /> :
        <span className={`grid size-9 shrink-0 place-items-center rounded-md font-display font-semibold ${inverse ? "bg-primary-foreground/10" : "bg-primary text-primary-foreground"}`}>{name.charAt(0)}</span>}
      <span className="min-w-0 break-words font-display text-lg leading-tight">{name}{admin && <span className="mt-1 block font-sans text-[10px] uppercase tracking-wider opacity-60">Administration</span>}</span>
    </Link>
  );
}

export function CompanyFavicon() {
  const { data: settings } = useSiteSettings();
  const { data: icon } = useCompanyAsset(settings?.favicon_url || settings?.logo_url);
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'));
    if (!icon) return;
    const originals = links.map(link => ({ link, href: link.href, type: link.type }));
    const added = links.length === 0 ? document.createElement("link") : null;
    if (added) { added.rel = "icon"; document.head.appendChild(added); links.push(added); }
    links.forEach(link => { link.href = icon; link.removeAttribute("type"); });
    return () => { added?.remove(); originals.forEach(({ link, href, type }) => { link.href = href; link.type = type; }); };
  }, [icon]);
  return null;
}

export function validMapEmbed(value?: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["www.google.com", "maps.google.com"].includes(url.hostname) && url.pathname.startsWith("/maps/embed") ? url.href : null;
  } catch { return null; }
}