
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));

CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.admin_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '' CHECK (char_length(full_name) <= 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE (full_name) ON public.admin_profiles TO authenticated;
GRANT ALL ON public.admin_profiles TO service_role;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read own profile" ON public.admin_profiles FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update own profile" ON public.admin_profiles FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (user_id = (select auth.uid()));

CREATE FUNCTION public.create_admin_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.admin_profiles (user_id) VALUES (NEW.user_id) ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_admin_profile() FROM public, anon, authenticated;
CREATE TRIGGER on_admin_role_added AFTER INSERT ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.create_admin_profile();

CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 30),
  service text NOT NULL DEFAULT '' CHECK (char_length(service) <= 100),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
REVOKE ALL ON public.enquiries FROM anon, authenticated;
GRANT INSERT (id, name, email, phone, service, message) ON public.enquiries TO anon, authenticated;
GRANT SELECT, DELETE, UPDATE (status) ON public.enquiries TO authenticated;
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send an enquiry" ON public.enquiries FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new');
CREATE POLICY "Admins read enquiries" ON public.enquiries FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update enquiries" ON public.enquiries FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete enquiries" ON public.enquiries FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.site_settings (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  contact_email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  whatsapp text NOT NULL DEFAULT '' CHECK (whatsapp ~ '^[0-9]*$'),
  address text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'code',
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true
);
CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  image_path text,
  url text,
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  summary text NOT NULL DEFAULT '',
  image_path text,
  url text,
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_label text NOT NULL DEFAULT '',
  features text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT false
);
CREATE TABLE public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  cover_image_path text,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true
);
CREATE TABLE public.pages (
  slug text PRIMARY KEY,
  title text NOT NULL,
  intro text NOT NULL DEFAULT '',
  sections jsonb NOT NULL DEFAULT '[]',
  published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins add settings" ON public.site_settings FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins change settings" ON public.site_settings FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['services','projects','products','pricing_plans','blog_posts','faqs','pages'] LOOP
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

-- Images: private bucket. Visitors can only read files attached to published items.
CREATE POLICY "Visitors view published site images" ON storage.objects FOR SELECT TO anon
  USING (bucket_id = 'site-media' AND (
    EXISTS (SELECT 1 FROM public.projects p WHERE p.published AND p.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.products pr WHERE pr.published AND pr.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.blog_posts b WHERE b.published AND b.cover_image_path = storage.objects.name)
  ));
CREATE POLICY "Signed in view published site images, admins all" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'site-media' AND (
    (select public.has_role((select auth.uid()), 'admin'))
    OR EXISTS (SELECT 1 FROM public.projects p WHERE p.published AND p.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.products pr WHERE pr.published AND pr.image_path = storage.objects.name)
    OR EXISTS (SELECT 1 FROM public.blog_posts b WHERE b.published AND b.cover_image_path = storage.objects.name)
  ));
CREATE POLICY "Admins upload site images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins replace site images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'site-media' AND (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (bucket_id = 'site-media' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins remove site images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'site-media' AND (select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.site_settings (id) VALUES (true);

INSERT INTO public.services (slug, title, description, icon, sort_order) VALUES
  ('ai-solutions', 'AI Solutions', 'Practical AI features and automation that help teams work smarter.', 'ai', 1),
  ('software-development', 'Software Development', 'Custom applications and business systems shaped around how you work.', 'code', 2),
  ('data-analytics', 'Data & Analytics', 'Dashboards, reporting and analysis that turn raw data into clear decisions.', 'chart', 3),
  ('cloud-digital-solutions', 'Cloud & Digital Solutions', 'Cloud setup, migration and digital tools that keep operations connected.', 'cloud', 4),
  ('training-consulting', 'Training & Consulting', 'Guidance and hands-on training to help your people use technology well.', 'training', 5),
  ('web-design', 'Web Design', 'Clear, responsive websites that present your brand with confidence.', 'web', 6),
  ('ecommerce-development', 'E-commerce Development', 'Online stores with smooth browsing, ordering and product management.', 'cart', 7),
  ('mobile-app-development', 'Mobile App Development', 'Mobile apps designed to be simple, reliable and useful on the go.', 'mobile', 8);

INSERT INTO public.faqs (question, answer, sort_order) VALUES
  ('What services do you offer?', 'AI solutions, software development, data and analytics, cloud and digital solutions, training and consulting, web design, e-commerce development and mobile app development.', 1),
  ('How is pricing decided?', 'Each project is quoted individually, based on the services needed, the features and level of complexity, connections to other tools, your preferred timeline and any training needed.', 2),
  ('How does a project work?', 'In four steps: we discover your goals and requirements, design the solution and share it for feedback, build and test it, then launch and hand it over.', 3),
  ('How do I request a quote?', 'Use the form on the Contact page. Choose the service you are interested in and describe what you want to create or improve.', 4);

INSERT INTO public.pages (slug, title, intro, sections) VALUES
('privacy', 'Privacy Policy', 'This policy explains what information Baffah Labs and Solutions collects through this website and how it is used.', $json$[
  {"heading": "Information we collect", "body": "When you send an enquiry or quote request, we collect the details you enter: your name, email address, phone number (if you provide it), the service you are interested in and your message."},
  {"heading": "How we use it", "body": "We use these details to respond to your enquiry, prepare a quote and communicate with you about your project. We do not sell your information."},
  {"heading": "Storage and access", "body": "Enquiries are stored in a protected database and can be viewed in the website only by authorised administrators. A copy of your enquiry may be emailed to the website owner as a notification."},
  {"heading": "Other services involved", "body": "Our website platform and hosting provider process data on our behalf and may record technical information such as your IP address, browser type and pages visited. Fonts are loaded from Google Fonts, so your browser connects to Google when you visit."},
  {"heading": "Cookies and browser storage", "body": "We do not use advertising cookies. Signing in to the administrator area stores a session in the administrator's browser."},
  {"heading": "Your choices", "body": "You can ask to see, correct or delete the information you sent us by contacting us through the Contact page."},
  {"heading": "Changes to this policy", "body": "We may update this policy from time to time. The date on this page shows when it was last changed."}
]$json$),
('terms', 'Terms of Use', 'These terms apply when you use the Baffah Labs and Solutions website.', $json$[
  {"heading": "Using this website", "body": "You may browse this website and contact us about our services. Do not misuse it, attempt to gain unauthorised access or submit unlawful or harmful content."},
  {"heading": "Information on this website", "body": "The content describes our services in general terms and may change. It is not a binding offer."},
  {"heading": "Quotes and projects", "body": "Sending an enquiry or quote request does not create a contract. The scope, price, timeline and other conditions of any project are agreed separately in writing."},
  {"heading": "Ownership", "body": "The Baffah Labs and Solutions name, logo and website content belong to Baffah Labs and Solutions and may not be reused without permission."},
  {"heading": "Availability", "body": "We aim to keep this website accurate and available, but we do not guarantee that it will always be error-free or uninterrupted."},
  {"heading": "Contact", "body": "Questions about these terms can be sent to us through the Contact page."}
]$json$);
