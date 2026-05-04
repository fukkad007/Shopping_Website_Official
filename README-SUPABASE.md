# FUKKAD Supabase Setup Guide

We are using **Supabase** for our database, authentication, and file storage. Since you haven't created a project yet, follow these steps to get your database running.

## Step 1: Create a Supabase Project
1. Go to [database.new](https://database.new) and log in.
2. Click **New Project**.
3. Organization: Select your organization (or create one).
4. Name: `Fukkad Store` (or whatever you prefer).
5. Database Password: Generate a strong password and save it securely.
6. Region: Select **Mumbai (ap-south-1)** for the lowest latency in India.
7. Click **Create new project**. It will take 1-2 minutes to provision.

## Step 2: Get your API Keys
Once the project is ready:
1. Go to **Project Settings** (the gear icon on the left sidebar) > **API**.
2. Find the **Project URL**. Copy it.
3. Find the **anon `public` key**. Copy it.
4. Find the **service_role `secret` key**. Copy it.

Open `.env.local` in this project and paste them in:
```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Step 3: Run the Database Schema
1. Go to the **SQL Editor** in the Supabase dashboard (left sidebar, `< >` icon).
2. Click **New Query**.
3. Open the file `supabase/migrations/00000000000000_schema.sql` from your code editor.
4. Copy the entire contents of that file.
5. Paste it into the Supabase SQL Editor.
6. Click **Run** (or press Cmd/Ctrl + Enter).
   - *This will create all your tables, enums, triggers, and RLS policies in one go.*

## Step 4: Create an Admin User Manually
Since you chose to manually create admins for security:
1. Go to **Authentication** > **Users** in the Supabase dashboard.
2. Click **Add User** > **Create new user**.
3. Enter your email (e.g., `admin@fukkad.com`) and a password.
4. Uncheck "Auto Confirm User" if you want to verify via email, or check it to confirm immediately.
5. Click **Create User**.
6. Now, go to **Table Editor** > **profiles**.
7. Find your newly created user row.
8. Double click the `role` cell and change it from `customer` to `admin`.
9. Hit enter to save.

## Step 5: Setup Storage Buckets
1. Go to **Storage** in the Supabase dashboard.
2. Click **New Bucket**.
3. Name it `products`. Make it **Public**.
4. Create another bucket named `avatars`. Make it **Public**.
5. Create another bucket named `hero`. Make it **Public**.

That's it! Your Supabase database is now fully configured and connected to the Next.js app.
