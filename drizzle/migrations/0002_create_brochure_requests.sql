CREATE TABLE public.brochure_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brochure text NOT NULL CHECK (char_length(brochure) BETWEEN 1 AND 100),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 255),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
  organisation text CHECK (char_length(organisation) <= 150),
  page_path text CHECK (char_length(page_path) <= 300),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.brochure_requests TO service_role;

ALTER TABLE public.brochure_requests ENABLE ROW LEVEL SECURITY;

CREATE INDEX brochure_requests_created_at_idx ON public.brochure_requests (created_at DESC);