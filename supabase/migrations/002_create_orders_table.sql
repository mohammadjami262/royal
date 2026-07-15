-- Create the orders table for tracking customer orders and payments
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    menu_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 1,
    special_requests TEXT DEFAULT '',
    stripe_session_id TEXT DEFAULT '',
    stripe_payment_intent TEXT DEFAULT '',
    total_amount NUMERIC DEFAULT 0,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (stripe_session_id)
);

-- Enable Row Level Security
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Allow service role full access
CREATE POLICY "Service role has full access to orders"
    ON public.orders
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Allow anon users to insert orders
CREATE POLICY "Anyone can insert orders"
    ON public.orders
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- Allow anon users to select orders
CREATE POLICY "Anyone can select orders"
    ON public.orders
    FOR SELECT
    TO anon
    USING (true);