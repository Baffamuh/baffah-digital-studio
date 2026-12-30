ALTER TABLE public.projects
  ADD COLUMN price_label text NOT NULL DEFAULT '' CHECK (char_length(price_label) <= 60),
  ADD COLUMN for_sale boolean NOT NULL DEFAULT false;