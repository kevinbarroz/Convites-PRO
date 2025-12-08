-- Create Events table for historical tracking
create table events (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  invite_id uuid references invites(id) on delete cascade, -- Nullable for global events
  type text not null, -- 'view', 'cta_click', 'rsvp'
  metadata jsonb -- Optional: { device: 'mobile', browser: 'chrome', etc. }
);

-- Enable RLS
alter table events enable row level security;

-- Policies
create policy "Public can insert events"
  on events for insert
  with check (true);

create policy "Authenticated users can view events"
  on events for select
  using (auth.role() = 'authenticated');
