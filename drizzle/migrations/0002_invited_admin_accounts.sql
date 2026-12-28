CREATE TABLE public.admin_invites (
  email text PRIMARY KEY CHECK (email = lower(btrim(email))),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.admin_invites FROM anon, authenticated;
GRANT ALL ON public.admin_invites TO service_role;
ALTER TABLE public.admin_invites ENABLE ROW LEVEL SECURITY;

-- The site has administrator accounts only, so refuse every other sign-up.
CREATE FUNCTION public.require_admin_invite()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.admin_invites WHERE email = lower(NEW.email)) THEN
    RAISE EXCEPTION 'This email is not approved for an account';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.require_admin_invite() FROM public, anon, authenticated;
CREATE TRIGGER require_admin_invite BEFORE INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.require_admin_invite();

-- Admin access only once the approved address is proven by email confirmation.
CREATE FUNCTION public.grant_invited_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.email_confirmed_at IS NOT NULL
     AND EXISTS (SELECT 1 FROM public.admin_invites WHERE email = lower(NEW.email)) THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.grant_invited_admin() FROM public, anon, authenticated;
CREATE TRIGGER grant_invited_admin AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.grant_invited_admin();