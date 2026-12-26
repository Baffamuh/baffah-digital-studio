
REVOKE ALL ON public.user_roles, public.admin_profiles, public.site_settings, public.services,
  public.projects, public.products, public.pricing_plans, public.blog_posts, public.faqs, public.pages
  FROM anon, authenticated;

GRANT SELECT ON public.site_settings, public.services, public.projects, public.products,
  public.pricing_plans, public.blog_posts, public.faqs, public.pages TO anon;
GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.services, public.projects, public.products,
  public.pricing_plans, public.blog_posts, public.faqs, public.pages TO authenticated;
GRANT SELECT ON public.user_roles TO authenticated;
GRANT SELECT, UPDATE (full_name) ON public.admin_profiles TO authenticated;
