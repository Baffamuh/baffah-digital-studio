ALTER TABLE public.site_settings
  ADD COLUMN content jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(content) = 'object');

CREATE TABLE public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  role_title text NOT NULL DEFAULT '' CHECK (char_length(role_title) <= 100),
  bio text NOT NULL DEFAULT '' CHECK (char_length(bio) <= 600),
  image_path text,
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL CHECK (char_length(btrim(author_name)) BETWEEN 1 AND 100),
  author_detail text NOT NULL DEFAULT '' CHECK (char_length(author_detail) <= 150),
  quote text NOT NULL CHECK (char_length(btrim(quote)) BETWEEN 1 AND 1000),
  image_path text,
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['team_members','testimonials'] LOOP
    EXECUTE format('REVOKE ALL ON public.%I FROM anon, authenticated', t);
    EXECUTE format('GRANT SELECT ON public.%I TO anon', t);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY "Public reads published" ON public.%I FOR SELECT TO anon USING (published)', t);
    EXECUTE format('CREATE POLICY "Signed in reads published, admins all" ON public.%I FOR SELECT TO authenticated USING (published OR (select public.has_role((select auth.uid()), ''admin'')))', t);
    EXECUTE format('CREATE POLICY "Admins add" ON public.%I FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')))', t);
    EXECUTE format('CREATE POLICY "Admins change" ON public.%I FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), ''admin''))) WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')))', t);
    EXECUTE format('CREATE POLICY "Admins remove" ON public.%I FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), ''admin'')))', t);
  END LOOP;
END $$;

-- Photos of published team members and testimonials are visible to visitors too.
ALTER POLICY "Visitors view published site images" ON storage.objects
  USING (bucket_id = 'site-media' AND (
    EXISTS (SELECT 1 FROM public.projects p WHERE p.published AND p.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.products pr WHERE pr.published AND pr.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.blog_posts b WHERE b.published AND b.cover_image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.team_members m WHERE m.published AND m.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.testimonials q WHERE q.published AND q.image_path = storage.objects.name)
  ));
ALTER POLICY "Signed in view published site images, admins all" ON storage.objects
  USING (bucket_id = 'site-media' AND (
    (select public.has_role((select auth.uid()), 'admin'))
    OR EXISTS (SELECT 1 FROM public.projects p WHERE p.published AND p.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.products pr WHERE pr.published AND pr.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.blog_posts b WHERE b.published AND b.cover_image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.team_members m WHERE m.published AND m.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.testimonials q WHERE q.published AND q.image_path = storage.objects.name)
  ));