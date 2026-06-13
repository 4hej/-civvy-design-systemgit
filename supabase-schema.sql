-- Run this in your Supabase SQL editor (supabase.com → your project → SQL editor)

-- Profiles (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  handle text unique,
  bio text,
  location text,
  avatar_url text,
  is_org boolean default false,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- Posts
create table if not exists public.posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  title text,
  caption text not null,
  image_url text,
  category text check (category in ('community','democracy','environment','justice','economy')),
  likes_count int default 0,
  comments_count int default 0,
  created_at timestamptz default now()
);

-- Follows
create table if not exists public.follows (
  follower_id uuid references public.profiles on delete cascade,
  following_id uuid references public.profiles on delete cascade,
  created_at timestamptz default now(),
  primary key (follower_id, following_id)
);

-- Notifications
create table if not exists public.notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  type text not null,
  message text not null,
  time_ago text,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Storage bucket for post images
insert into storage.buckets (id, name, public) values ('post-images', 'post-images', true)
on conflict do nothing;

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.follows enable row level security;
alter table public.notifications enable row level security;

-- Profiles: anyone can read, only owner can update
create policy "Public profiles" on public.profiles for select using (true);
create policy "Own profile" on public.profiles for all using (auth.uid() = id);

-- Posts: anyone can read, only owner can insert/update/delete
create policy "Public posts" on public.posts for select using (true);
create policy "Own posts" on public.posts for insert with check (auth.uid() = user_id);
create policy "Delete own posts" on public.posts for delete using (auth.uid() = user_id);

-- Follows: anyone can read, only follower can insert/delete
create policy "Public follows" on public.follows for select using (true);
create policy "Own follows" on public.follows for insert with check (auth.uid() = follower_id);
create policy "Delete follows" on public.follows for delete using (auth.uid() = follower_id);

-- Notifications: only owner can read
create policy "Own notifications" on public.notifications for select using (auth.uid() = user_id);

-- Storage: anyone can read post images, only auth users can upload
create policy "Public images" on storage.objects for select using (bucket_id = 'post-images');
create policy "Upload images" on storage.objects for insert with check (bucket_id = 'post-images' and auth.role() = 'authenticated');

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, handle)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    lower(replace(coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), ' ', '.'))
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
