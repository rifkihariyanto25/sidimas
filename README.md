# 🌄 SIDIMAS, Sistem Informasi Digital Banyumas

Competition project by Team Asal Masuk (Telkom University Purwokerto): a website about tourism, culinary and culture in Banyumas Regency, with an admin panel to manage the content.

**Live:** https://sidimas-six.vercel.app (admin panel at `/admin/login`)

## Features

- Home page with a search box and the newest entries and photos of each category.
- One page per category (`/wisata`, `/kuliner`, `/budaya`) with its own search, and a detail page per entry (`/wisata/{id}`).
- Search across all categories with a category filter (`/cari`).
- Google Maps links for places.
- Admin panel: add, edit and delete content, with up to 5 images per item.
- Admin sign-in through Supabase Auth. Only users with the `admin` role can change data.

## Tech stack

Next.js 15 (App Router), React 18, Supabase (database, auth, storage), Tailwind CSS 3, Plus Jakarta Sans.

## Run it locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/rifkihariyanto25/sidimas.git
cd sidimas
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Then `npm run dev` and open http://localhost:3000.

## Supabase setup

### 1. Tables (new project only)

```sql
create table public.konten (
  id uuid primary key default gen_random_uuid(),
  kategori text not null check (kategori in ('wisata', 'budaya', 'kuliner')),
  gambar_url text default '',
  created_at timestamptz default now()
);

create table public.konten_wisata (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  subtittle text,
  deskripsi text,
  funfact text,
  gambar_url text,
  created_at timestamptz default now()
);

create table public.konten_kuliner (like public.konten_wisata including all);
create table public.konten_budaya (like public.konten_wisata including all);
```

`gambar_url` in the category tables holds several image addresses separated by `|||`. The column name `subtittle` is spelled that way in the code.

### 2. Storage

Create a **public** bucket named `images`.

### 3. Security rules and admin account (required)

1. Run [`supabase/policies.sql`](supabase/policies.sql) in the SQL editor. It **replaces** all policies on the four content tables and on `storage.objects`: everyone can read, only admins can write. If your project has other storage buckets, add their policies again afterwards.
2. In **Authentication > Users > Add user**, create the admin with an email and a strong password (tick Auto Confirm).
3. Give that user the role:

```sql
update auth.users
set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
where email = 'your-admin@example.com';
```

Sign in (again) at `/admin/login`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Tests for the content helpers |

## Folder structure

```
src/app/            pages (home, wisata, kuliner, budaya, cari, detail, admin)
src/app/components/ shared components; admin/ holds the dashboard parts
src/lib/            Supabase client and content helpers
supabase/           SQL security rules
tests/              tests
```

## Design

- Colours: green and yellow from the SIDimas logo, sogan brown from Banyumas batik (`tailwind.config.js`).
- Pattern: `public/lumbon.svg`, based on the Lumbon (taro leaf) batik motif.
- Typeface: Plus Jakarta Sans.

## Team

| Name | Responsibility |
| --- | --- |
| Rifki Aditya Hariyanto | Backend Developer & Project Lead |
| Muhammad Fikri Fauzi | Frontend Developer & UI Implementation |
| Muhamad Dimas Nurzaky | Frontend Developer & UI/UX Designer |
| Aghisna Aulia Rahma | UI/UX Designer & Content Management |

## 📝 License

Copyright (c) 2025 RAFFZ Project (Team Asal Masuk). All rights reserved. See [LICENSE](LICENSE). Contact: [Rifki Aditya Hariyanto](https://github.com/rifkihariyanto25).

---

## 👥 Team

<div align="center">

### **Team Asal Masuk**

**Telkom University Purwokerto**

</div>

| Role | Name                       | Responsibility                         |
| ---- | -------------------------- | -------------------------------------- |
| 👨‍💻   | **Rifki Aditya Hariyanto** | Backend Developer & Project Lead       |
| 👨‍💻   | **Muhammad Fikri Fauzi**   | Frontend Developer & UI Implementation |
| 👨‍💻   | **Muhamad Dimas Nurzaky**  | Frontend Developer & UI/UX Designer    |
| 👩‍💻   | **Aghisna Aulia Rahma**    | UI/UX Designer & Content Management    |
