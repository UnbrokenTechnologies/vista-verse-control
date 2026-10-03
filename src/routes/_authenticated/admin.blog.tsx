import { createFileRoute } from "@tanstack/react-router";
import { CrudTable } from "@/components/admin/CrudTable";

export const Route = createFileRoute("/_authenticated/admin/blog")({
  component: () => (
    <CrudTable
      table="blog_posts" title="Blog posts" orderBy="created_at" ascending={false}
      columns={["title", "author", "published_at", "is_published"]}
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "Slug (URL)", required: true },
        { key: "author", label: "Author" },
        { key: "published_at", label: "Publish date", type: "date" },
        { key: "image_url", label: "Image URL" },
        { key: "excerpt", label: "Excerpt", type: "textarea" },
        { key: "content", label: "Content", type: "textarea" },
        { key: "is_published", label: "Published", type: "bool" },
      ]}
    />
  ),
});
