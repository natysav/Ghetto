-- Run this in your Supabase SQL Editor (supabase.com → your project → SQL Editor)

-- Workouts table: one row per session you start
create table workouts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  session_id text not null,
  session_name text not null,
  date date not null default current_date,
  is_deload boolean default false,
  notes text,
  created_at timestamptz default now()
);

-- Exercise logs: one row per exercise in a workout
create table exercise_logs (
  id uuid default gen_random_uuid() primary key,
  workout_id uuid references workouts(id) on delete cascade not null,
  exercise_id text not null,
  exercise_name text not null,
  completed boolean default false,
  notes text,
  video_url text,
  created_at timestamptz default now()
);

-- Row Level Security: users can only see/edit their own data
alter table workouts enable row level security;
alter table exercise_logs enable row level security;

create policy "Users can view own workouts"
  on workouts for select using (auth.uid() = user_id);

create policy "Users can insert own workouts"
  on workouts for insert with check (auth.uid() = user_id);

create policy "Users can update own workouts"
  on workouts for update using (auth.uid() = user_id);

create policy "Users can delete own workouts"
  on workouts for delete using (auth.uid() = user_id);

create policy "Users can view own exercise logs"
  on exercise_logs for select using (
    workout_id in (select id from workouts where user_id = auth.uid())
  );

create policy "Users can insert own exercise logs"
  on exercise_logs for insert with check (
    workout_id in (select id from workouts where user_id = auth.uid())
  );

create policy "Users can update own exercise logs"
  on exercise_logs for update using (
    workout_id in (select id from workouts where user_id = auth.uid())
  );

create policy "Users can delete own exercise logs"
  on exercise_logs for delete using (
    workout_id in (select id from workouts where user_id = auth.uid())
  );
