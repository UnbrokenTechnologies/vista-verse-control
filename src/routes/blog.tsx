import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useBlogPosts } from "@/lib/cms";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Travel blog & guides — Vantora Travels" },
      { name: "description", content: "Destination guides, best times to visit and budget tips from our travel desk." },
      { property: "og:title", content: "Travel blog — Vantora Travels" },
      { property: "og:description", content: "Destination guides and travel tips from our travel desk." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { data: posts } = useBlogPosts();
  return (
    <SiteLayout>
      <section className="border-b border-primary/10 bg-primary/5">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="eyebrow mb-2">Travel journal</p>
          <h1 className="text-4xl text-balance">Guides from our travel desk</h1>
        </div>
      </section>
      <section className="mx-auto max-w-3xl space-y-6 px-5 py-12 sm:px-8">
        {(posts ?? []).map((post) => (
          <article key={post.id} className="rounded-3xl bg-card p-8 ring-1 ring-black/5">
            <p className="text-xs text-foreground/50">
              {post.author} · {post.published_at ? new Date(post.published_at).toLocaleDateString("en-IN") : ""}
            </p>
            <h2 className="mt-2 text-2xl text-balance">{post.title}</h2>
            <p className="mt-2 font-medium text-foreground/70">{post.excerpt}</p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70">{post.content}</p>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
