import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { imageUrl, publicClient, unwrap } from "./content.server";
import { contentOverrides } from "./site-content";
import { portfolioSearchFilter } from "./portfolio-search";

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  const data = unwrap(
    await publicClient()
      .from("site_settings")
      .select("contact_email, phone, whatsapp, address")
      .maybeSingle(),
  );
  return data ?? { contact_email: "", phone: "", whatsapp: "", address: "" };
});

export const getServices = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("services")
      .select("slug, title, description, icon")
      .eq("published", true)
      .order("sort_order"),
  );
  return rows ?? [];
});

export const getProjects = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("projects")
      .select("id, title, summary, url, image_path, price_label, for_sale")
      .eq("published", true)
      .order("sort_order")
      .order("created_at", { ascending: false }),
  );
  return Promise.all(
    (rows ?? []).map(async (row) => ({
      id: row.id,
      price: row.price_label,
      forSale: row.for_sale,
      title: row.title,
      summary: row.summary,
      url: row.url,
      image: await imageUrl(row.image_path),
    })),
  );
});

export const getPortfolioProjects = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z
      .object({
        q: z.string().max(100),
        sale: z.boolean(),
        page: z.number().int().min(1).max(10000),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    let query = publicClient()
      .from("projects")
      .select("id, title, summary, url, image_path, price_label, for_sale", { count: "exact" })
      .eq("published", true);
    if (data.sale) query = query.eq("for_sale", true);
    const filter = portfolioSearchFilter(data.q);
    if (filter) query = query.or(filter);
    const result = await query
      .order("sort_order")
      .order("created_at", { ascending: false })
      .order("id")
      .range((data.page - 1) * 12, data.page * 12 - 1);
    const rows = unwrap(result);
    return {
      total: result.count ?? 0,
      items: await Promise.all(
        (rows ?? []).map(async (row) => ({
          id: row.id,
          title: row.title,
          summary: row.summary,
          url: row.url,
          price: row.price_label,
          forSale: row.for_sale,
          image: await imageUrl(row.image_path),
        })),
      ),
    };
  });

export const getEnquiryProject = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ id: z.string() }).parse(data))
  .handler(async ({ data }) => {
    if (!z.string().uuid().safeParse(data.id).success) return null;
    return unwrap(
      await publicClient()
        .from("projects")
        .select("id, title")
        .eq("id", data.id)
        .eq("published", true)
        .maybeSingle(),
    );
  });

export const getProducts = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("products")
      .select("id, name, summary, url, image_path")
      .eq("published", true)
      .order("sort_order")
      .order("created_at", { ascending: false }),
  );
  return Promise.all(
    (rows ?? []).map(async (row) => ({
      id: row.id,
      title: row.name,
      summary: row.summary,
      url: row.url,
      image: await imageUrl(row.image_path),
    })),
  );
});

export const getPricingPlans = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("pricing_plans")
      .select("id, name, description, price_label, features")
      .eq("published", true)
      .order("sort_order"),
  );
  return rows ?? [];
});

export const getFaqs = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("faqs")
      .select("id, question, answer")
      .eq("published", true)
      .order("sort_order"),
  );
  return rows ?? [];
});

export const getBlogPosts = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("blog_posts")
      .select("slug, title, excerpt, published_at, cover_image_path")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(100),
  );
  return Promise.all(
    (rows ?? []).map(async (row) => ({
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      publishedAt: row.published_at,
      image: await imageUrl(row.cover_image_path),
    })),
  );
});

const slugInput = (data: unknown) => z.object({ slug: z.string().min(1).max(200) }).parse(data);

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator(slugInput)
  .handler(async ({ data }) => {
    const row = unwrap(
      await publicClient()
        .from("blog_posts")
        .select("title, excerpt, body, published_at, cover_image_path")
        .eq("slug", data.slug)
        .eq("published", true)
        .maybeSingle(),
    );
    if (!row) return null;
    return {
      title: row.title,
      excerpt: row.excerpt,
      body: row.body,
      publishedAt: row.published_at,
      image: await imageUrl(row.cover_image_path),
    };
  });

const sectionsSchema = z.array(z.object({ heading: z.string(), body: z.string() })).catch([]);

export const getPage = createServerFn({ method: "GET" })
  .inputValidator(slugInput)
  .handler(async ({ data }) => {
    const row = unwrap(
      await publicClient()
        .from("pages")
        .select("title, intro, sections, updated_at")
        .eq("slug", data.slug)
        .eq("published", true)
        .maybeSingle(),
    );
    if (!row) return null;
    return {
      title: row.title,
      intro: row.intro,
      sections: sectionsSchema.parse(row.sections),
      updatedAt: row.updated_at,
    };
  });

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const row = unwrap(await publicClient().from("site_settings").select("content").maybeSingle());
  return contentOverrides(row?.content);
});

export const getTeam = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("team_members")
      .select("id, name, role_title, bio, image_path")
      .eq("published", true)
      .order("sort_order")
      .order("created_at"),
  );
  return Promise.all(
    (rows ?? []).map(async (row) => ({
      id: row.id,
      name: row.name,
      role: row.role_title,
      bio: row.bio,
      image: await imageUrl(row.image_path),
    })),
  );
});

export const getTestimonials = createServerFn({ method: "GET" }).handler(async () => {
  const rows = unwrap(
    await publicClient()
      .from("testimonials")
      .select("id, author_name, author_detail, quote, image_path")
      .eq("published", true)
      .order("sort_order")
      .order("created_at", { ascending: false }),
  );
  return Promise.all(
    (rows ?? []).map(async (row) => ({
      id: row.id,
      name: row.author_name,
      detail: row.author_detail,
      quote: row.quote,
      image: await imageUrl(row.image_path),
    })),
  );
});
