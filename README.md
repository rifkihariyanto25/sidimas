# 🌄 SIDIMAS, Sistem Informasi Digital Banyumas

Competition project by Team Asal Masuk (Telkom University Purwokerto): a website about tourism, culinary and culture in Banyumas Regency, with an admin panel to manage the content.

**Live:** https://sidimas-six.vercel.app (admin panel at `/admin/login`)

## Features

- Home page with a search box and the first entries of each category.
- One page per category (`/wisata`, `/kuliner`, `/budaya`) with its own search, and a detail page per entry (`/wisata/{id}`).
- Search across all categories with a category filter (`/cari`).
- Map of Banyumas on `/wisata`: tapping a point changes the places shown next to it (points are in `src/lib/peta.js`).
- Google Maps links for places.
- Search engine basics: a title, description, canonical address and preview image per page, structured data, `/sitemap.xml` and `/robots.txt` (`src/lib/seo.js`).
- Every entry lists its sources, and photos from Wikimedia Commons show their author and licence.
- Admin panel (needs a Supabase project, and does not change the public pages at the moment): add, edit and delete content, with up to 5 images per item.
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

Then `npm run dev` and open http://localhost:3000. The public pages need no database.

## Edit the content

Everything on the wisata, kuliner and budaya pages is in [`src/lib/data-konten.js`](src/lib/data-konten.js). Copy an entry, change it, and put the photo in `public/konten/`. `npm test` checks that every entry has a unique address, a source, and existing photos with alt text.

Search for `PERLU DIISI` to find what is still missing. Opening hours and ticket prices are left out on purpose until someone confirms them.

## Supabase setup (admin panel only)

The original Supabase project was deleted, so `/admin` cannot be used until there is a new one. Put its URL and publishable key in `src/lib/supabase.js` and its host name in `next.config.mjs`.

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
src/lib/            content, content helpers, Supabase client
public/konten/      photos of the entries
supabase/           SQL security rules
tests/              tests
```

## Design

- Colours: green and yellow from the SIDimas logo, sogan brown from Banyumas batik (`tailwind.config.js`).
- Pattern: `public/lumbon.svg`, based on the Lumbon (taro leaf) batik motif.
- Typeface: Plus Jakarta Sans.

## Photo credits

The files in `public/konten/` come from Wikimedia Commons and were cropped and compressed. Author, licence and link are in `src/lib/data-konten.js` and on each entry's page. They keep their own licence (CC BY-SA), so the copyright notice below does not cover them.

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
