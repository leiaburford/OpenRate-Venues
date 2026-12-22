create table if not exists venues (
  id text primary key,
  slug text unique not null,
  name text not null,
  city text not null,
  city_slug text not null,
  state text not null,
  state_code text not null,
  state_slug text not null,
  style text not null,
  style_slug text not null,
  tagline text not null,
  description text not null,
  starting_price integer not null,
  weekday_price integer not null,
  friday_price integer not null,
  saturday_price integer not null,
  sunday_price integer not null,
  saturday_peak_min integer not null,
  saturday_peak_max integer not null,
  saturday_offpeak_min integer not null,
  saturday_offpeak_max integer not null,
  min_guests integer not null,
  max_guests integer not null,
  included_hours integer not null,
  byo_alcohol boolean not null,
  byo_catering boolean not null,
  indoor boolean not null,
  outdoor boolean not null,
  featured boolean not null default false,
  exclusive_city_sponsor boolean not null default false,
  amenities text not null,
  contact_email text not null,
  contact_phone text not null,
  website text,
  is_sample boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists venues_state_idx on venues (state_slug);
create index if not exists venues_city_idx on venues (state_slug, city_slug);
create index if not exists venues_style_idx on venues (style_slug);
create index if not exists venues_featured_idx on venues (featured, exclusive_city_sponsor);

create table if not exists inquiries (
  id text primary key,
  venue_id text not null,
  venue_slug text not null,
  venue_name text not null,
  name text not null,
  email text not null,
  phone text,
  event_date text,
  guest_count integer,
  event_type text,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_idx on inquiries (created_at desc);
create index if not exists inquiries_email_idx on inquiries (email);

create table if not exists checkout_sessions (
  id text primary key,
  venue_id text not null,
  venue_slug text not null,
  email text not null,
  tier text not null,
  mode text not null,
  status text not null default 'pending',
  stripe_session_id text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists app_kv (
  key text primary key,
  value text not null
);
