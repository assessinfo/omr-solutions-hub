CREATE TABLE public.partner_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL,
 company text NOT NULL,
 location text NOT NULL,
 partner_type text NOT NULL,
 interests text[] NOT NULL,
 business_website text,
 message text,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.partner_applications TO service_role;
ALTER TABLE public.partner_applications ENABLE ROW LEVEL SECURITY;
CREATE INDEX partner_applications_created_at_idx ON public.partner_applications (created_at DESC);