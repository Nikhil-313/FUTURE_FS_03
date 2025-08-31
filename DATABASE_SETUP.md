# 🗄️ Supabase Database Setup

## 📝 Required Steps to Complete Database Migration

### 1. Create Supabase Account & Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up or sign in
3. Create a new project
4. Choose a database password
5. Select a region (closest to your users)

### 2. Get Your API Keys
1. Go to Project Settings → API
2. Copy your **Project URL**
3. Copy your **anon/public key**
4. Update your `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Create Database Tables
In your Supabase SQL Editor, run this SQL:

```sql
-- Enable Row Level Security
alter table auth.users enable row level security;

-- Create profiles table
create table profiles (
  id uuid references auth.users(id) primary key,
  email text unique not null,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create updated_at trigger
create or replace function handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function handle_updated_at();

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;

-- Policies
create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on profiles
  for insert with check (auth.uid() = id);
```

### 4. Optional: Order History Table
```sql
-- Create orders table for future use
create table orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) not null,
  items jsonb not null,
  total_amount decimal(10,2) not null,
  status text default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table orders enable row level security;

create policy "Users can view own orders" on orders
  for select using (auth.uid() = user_id);

create policy "Users can create own orders" on orders
  for insert with check (auth.uid() = user_id);
```

### 5. Enable Authentication
1. Go to Authentication → Settings
2. Enable email authentication
3. Configure email templates (optional)
4. Set site URL to `http://localhost:3003` (for development)

## 🔄 Migration Benefits

### ✅ What You Get:
- **Real PostgreSQL Database** - Production-ready
- **Built-in Authentication** - Secure user management
- **Row Level Security** - Data protection
- **Real-time Subscriptions** - Live data updates
- **Automatic Backups** - Data safety
- **Scalable** - Handles thousands of users
- **Admin Dashboard** - View/manage data

### 📊 Data Storage:
- **Users**: Stored in `auth.users` table (secure)
- **Profiles**: Stored in `profiles` table (customizable)
- **Orders**: Stored in `orders` table (future feature)

### 🔐 Security Features:
- Encrypted passwords
- JWT tokens
- Row-level security
- Email verification
- Password reset
- Session management

## 🚀 Next Steps:
1. Complete the Supabase setup above
2. Update your `.env.local` file
3. Replace the demo auth provider
4. Test the new authentication system
