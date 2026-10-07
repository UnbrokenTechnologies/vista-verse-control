import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, MessageCircle, X } from "lucide-react";
import { useNavItems, useSiteSettings } from "@/lib/cms";
import { CompanyBrand } from "./CompanyBrand";

function Brand({ settings }: { settings?: { company_name?: string } | null | undefined }) {
  const name = settings?.company_name ?? "Vantora Travels";
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid size-8 place-items-center rounded-md bg-primary font-display text-sm font-semibold text-primary-foreground">
        {name.charAt(0)}
      </span>
      <span className="font-display text-lg tracking-tight">{name}</span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { data: settings } = useSiteSettings();
  const { data: nav } = useNavItems();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {settings?.topbar_enabled !== false && (
        <div className="bg-primary text-[13px] text-primary-foreground/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" />
              {settings?.topbar_message ?? "Plan your dream holiday with us"}
            </p>
            <div className="hidden items-center gap-5 sm:flex">
              {settings?.helpline && (
                <a href={`tel:${settings.helpline}`} className="flex items-center gap-1.5 hover:text-accent">
                  <Phone className="size-3.5" /> {settings.helpline}
                </a>
              )}
              {settings?.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-accent"
                >
                  <MessageCircle className="size-3.5" /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-primary/10 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <div className="min-w-0 max-w-[55%] lg:max-w-[25%]"><CompanyBrand /></div>
          <nav className="hidden items-center gap-7 text-sm text-foreground/70 lg:flex">
            {(nav ?? []).map((item) => (
              <Link
                key={item.id}
                to={item.url}
                className="hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground ring-1 ring-accent/40 transition-transform hover:-translate-y-0.5"
            >
              Plan My Trip
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-primary/10 bg-background px-5 py-3 lg:hidden">
            {(nav ?? []).map((item) => (
              <Link
                key={item.id}
                to={item.url}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm text-foreground/75"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-primary text-primary-foreground/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3"><CompanyBrand inverse /></div>
            <p className="max-w-[36ch] text-sm text-primary-foreground/60">{settings?.footer_about}</p>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-primary-foreground">Explore</p>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <Link to="/packages">Tour packages</Link>
              </li>
              <li>
                <Link to="/destinations">Destinations</Link>
              </li>
              <li>
                <Link to="/offers">Offers</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-primary-foreground">Company</p>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
              <li>
                <Link to="/auth">Admin login</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-medium text-primary-foreground">Support</p>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              {settings?.helpline && <li>Helpline {settings.helpline}</li>}
              {settings?.secondary_phone && <li><a href={`tel:${settings.secondary_phone}`}>{settings.secondary_phone}</a></li>}
              {settings?.email && <li>{settings.email}</li>}
              {settings?.secondary_email && <li><a href={`mailto:${settings.secondary_email}`}>{settings.secondary_email}</a></li>}
              {settings?.office_hours && <li>{settings.office_hours}</li>}
              {settings?.address && <li>{settings.address}</li>}
              {settings?.gst_number && <li>GSTIN: {settings.gst_number}</li>}
              {settings?.cin_number && <li className="break-all">CIN: {settings.cin_number}</li>}
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-5 text-xs text-primary-foreground/50 sm:flex-row sm:px-8">
            <p>
              © {new Date().getFullYear()} {settings?.company_name ?? "Vantora Travels"}
            </p>
            <p>Made in India, travelled everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
