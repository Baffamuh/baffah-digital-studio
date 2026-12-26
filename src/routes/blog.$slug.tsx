import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/page-header";
import { getBlogPost } from "@/lib/content.functions";
import { pageHead, site } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getBlogPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) =>
    pageHead(loaderData?.title ?? "Article", loaderData?.excerpt || site.description),
  component: BlogPostPage,
});

function BlogPostPage() {
  const post = Route.useLoaderData();

  return (
    <main>
      <PageHeader eyebrow="Blog" title={post.title} />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        {post.image ? <img src={post.image} alt="" className="mb-10 w-full rounded-xl" /> : null}
        <p className="leading-relaxed whitespace-pre-line">{post.body}</p>
        <Link to="/blog" className="mt-10 inline-block font-semibold text-primary hover:underline">
          Back to all articles
        </Link>
      </article>
    </main>
  );
}
