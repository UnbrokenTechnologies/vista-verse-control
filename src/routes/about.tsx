import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useSiteSettings, useStats } from "@/lib/cms";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About us — Vantora Travels" },
      { name: "description", content: "Who we are, how we plan trips and why travellers keep coming back." },
      { property: "og:title", content: "About Vantora Travels" },
      { property: "og:description", content: "Who we are and how we plan trips across India and abroad." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data: settings } = useSiteSettings();
  const { data: stats } = useStats();
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <p className="eyebrow mb-2">About us</p>
        <h1 className="text-4xl text-balance sm:text-5xl">{settings?.tagline}</h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground/70">{settings?.footer_about}</p>
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {(stats ?? []).map((s) => (
            <div key={s.id}>
              <p className="font-display text-3xl">{s.value}</p>
              <p className="text-sm text-foreground/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
