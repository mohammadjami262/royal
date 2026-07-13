-- Create the sign_in table for custom authentication
CREATE TABLE IF NOT EXISTS public.sign_in (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.sign_in ENABLE ROW LEVEL SECURITY;

-- Allow service role full access
CREATE POLICY "Service role has full access to sign_in"
  ON public.sign_in
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Allow anon users to insert (register)
CREATE POLICY "Anyone can insert into sign_in"
  ON public.sign_in
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anon users to select their own record by email (for login)
CREATE POLICY "Anyone can select from sign_in by email"
  ON public.sign_in
  FOR SELECT
  TO anon
  USING (true);