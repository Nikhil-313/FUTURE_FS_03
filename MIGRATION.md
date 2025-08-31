# 🔄 Database Migration Guide

This guide helps you migrate from localStorage to Supabase database when you're ready.

## 📋 Prerequisites

- Supabase account and project
- Project URL and API key
- Environment variables configured

## 🛠️ Migration Steps

### 1. Environment Setup
```bash
# Already configured in .env.local
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 2. Database Schema
```sql
-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User sessions
CREATE TABLE user_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rewards/Points
CREATE TABLE user_rewards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  points INTEGER DEFAULT 0,
  tier VARCHAR(50) DEFAULT 'Bronze',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Component Migration
1. Replace `AuthProvider` with `SupabaseAuthProvider` in `app/layout.tsx`
2. Update auth forms to use Supabase forms
3. Replace `useAuth` with `useSupabaseAuth` in components

### 4. Data Migration
Use the migration interface at `/migration` to:
- Export localStorage data
- Import to Supabase
- Validate migration

## 🔧 Migration Interface

Visit `http://localhost:3000/migration` for guided migration tools.

## ⚠️ Important Notes

- Backup localStorage data before migration
- Test authentication flow thoroughly
- Update all auth-related components
- Verify database permissions

## 🆘 Rollback Plan

If migration fails:
1. Revert component changes
2. Re-enable localStorage system
3. Check error logs
4. Contact support

---
**Ready to implement when you need professional database features!**
