-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users Table (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  email varchar unique,
  username varchar unique,
  display_name varchar,
  avatar_url varchar,
  bio text,
  favorite_genres integer[],
  location varchar,
  website varchar,
  is_public boolean default true,
  show_watchlist boolean default true,
  show_ratings boolean default true,
  show_reviews boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Ratings Table
create table public.ratings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) not null,
  content_type text check (content_type in ('movie', 'tv')),
  content_id integer not null,
  rating decimal(3, 1) check (rating >= 1 and rating <= 10),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, content_type, content_id)
);

-- Watchlist Table
create table public.watchlist (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) not null,
  content_type text check (content_type in ('movie', 'tv')),
  content_id integer not null,
  is_watched boolean default false,
  watched_at timestamp with time zone,
  added_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, content_type, content_id)
);

-- Reviews Table
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) not null,
  content_type text check (content_type in ('movie', 'tv')),
  content_id integer not null,
  rating decimal(3, 1),
  title varchar,
  content text,
  has_spoilers boolean default false,
  helpful_count integer default 0,
  is_hidden boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.ratings enable row level security;
alter table public.watchlist enable row level security;
alter table public.reviews enable row level security;

-- Policies
create policy "Public profiles are viewable by everyone"
  on public.users for select
  using ( is_public = true );

create policy "Users can insert their own profile"
  on public.users for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile"
  on public.users for update
  using ( auth.uid() = id );

create policy "Ratings are viewable by everyone"
  on public.ratings for select
  using ( true );

create policy "Users can insert their own ratings"
  on public.ratings for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own ratings"
  on public.ratings for update
  using ( auth.uid() = user_id );
