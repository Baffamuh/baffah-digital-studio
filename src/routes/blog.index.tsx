import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { getBlogPosts } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead("Blog", "News and articles from Baffah Labs and Solutions."),
  loader: () => getBlogPosts(),
  component: BlogPage,
});

function BlogPage() {
  const posts = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Blog" title="News and articles" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        {posts.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug} className="overflow-hidden rounded-xl border bg-card">
                {post.image ? (
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                ) : null}
                <div className="p-6">
                  <h2 className="text-lg font-semibold">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={Newspaper}
            title="No articles published yet"
            text="New articles will appear here when they are published."
          />
        )}
      </div>
    </main>
  );
}
