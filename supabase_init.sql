-- Supabase table: food_logs
create table if not exists public.food_logs (
  id uuid primary key default gen_random_uuid(),
  user_id text,
  date timestamptz,
  image_url text,
  food_name text,
  kcal_estimate int,
  raw jsonb,
  created_at timestamptz default now()
);
