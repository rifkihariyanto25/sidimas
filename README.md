# 🌄 SIDIMAS - Banyumas Digital Information System

[![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=for-the-badge&logo=supabase)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)

> **🏆 Competition Project** - A comprehensive digital platform for promoting and managing information on tourism, culinary, and culture in Banyumas Regency, Indonesia.

<div align="center">

### 🌐 Live Demo

**🔗 Production:** [https://sidimas-six.vercel.app](https://sidimas-six.vercel.app)

**🔐 Admin Panel:** [https://sidimas-six.vercel.app/admin/login](https://sidimas-six.vercel.app/admin/login)

---

</div>

## 📋 System Description

**SIDIMAS (Sistem Informasi Digital Banyumas)** is a modern web platform developed to help residents and tourists explore the richness of Banyumas Regency. The system provides complete information on:

- 🏞️ **Tourism (Wisata)**: Natural, cultural, and educational destinations
- 🍜 **Culinary (Kuliner)**: Local specialties and places to eat
- 🎭 **Culture (Budaya)**: Arts, traditions, and cultural heritage of Banyumas

### 🎯 Project Goals

**SIDIMAS** was developed as a digital solution to support tourism and cultural preservation in Banyumas Regency, with these goals:

1. **📈 Local Tourism Promotion**: Increase the national visibility of Banyumas destinations
2. **🎨 Cultural Preservation**: Document and promote local cultural heritage
3. **💻 Digital Information**: Provide easy, fast, and centralized access to tourism information
4. **⚡ Easy Management**: Admins can manage content in real time without coding
5. **🎯 User Experience**: Modern and responsive interface for all devices

---

## ✨ Main Features

#### 1. **Homepage with Hero Slider**

- **Dynamic Slides**: 3 main slides (Wisata, Kuliner, Budaya) with smooth transitions
- **Logo Loop Animation**: Showcases the 4 latest images per category with infinite scroll
- **Auto-Play**: Slides change automatically every 5 seconds
- **Swiper Navigation**: Pagination dots and navigation arrows
- **Fade Effect**: Slide transitions use a fade effect
- **Real-time Data**: Data comes directly from the Supabase database

#### 2. **Category Pages**

- **Tourism Page (Wisata)**:
  - Grid display of tourist destinations
  - Filter and search functionality
  - Detail view with images, description, and location
- **Culinary Page (Kuliner)**:
  - Showcase of Banyumas specialties
  - Information on places to eat
  - Ratings and reviews (upcoming)
- **Culture Page (Budaya)**:
  - Timeline of arts and traditions
  - Interactive culture gallery
  - Cultural event information

#### 3. **Admin Dashboard**

- **Multi-Category Management**:
  - Dashboard (Homepage Content)
  - Wisata Management
  - Kuliner Management
  - Budaya Management
- **CRUD Operations**:
  - Create: Upload an image + fill in the form
  - Read: Grid/list view of content
  - Update: Edit content with a preview
  - Delete: Delete content with confirmation
- **Image Upload**:
  - Direct upload to Supabase Storage
  - Auto-resize and optimization
  - Preview before upload
  - Format and size validation
- **Real-time Updates**: Changes are synchronized immediately

#### 4. **Responsive Design**

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layout for tablets
- **Desktop Optimization**: Full features on desktop
- **Cross-browser Compatible**: Support Chrome, Firefox, Safari, Edge

#### 5. **Performance Optimization**

- **Next.js Image Component**: Automatic image optimization
- **Lazy Loading**: Load image on demand
- **Code Splitting**: Automatic code splitting by Next.js
- **Static Generation**: Pre-rendering for maximum performance
- **CDN Delivery**: Asset delivery via Vercel CDN

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 14+](https://nextjs.org) (App Router)
  - Server Components & Client Components
  - File-based Routing
  - API Routes (unused, prefer Supabase direct)
- **Language**: JavaScript/JSX (ES6+)
- **Styling**:
  - [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
  - Custom CSS - For animations and special styling
  - CSS Modules - Scoped styling per component
- **UI Libraries**:
  - [Swiper.js](https://swiperjs.com) - Modern slider/carousel (v11+)
  - [Framer Motion](https://www.framer.com/motion) - Animation library
  - Next.js Image - Automatic image optimization

### Backend

- **Database**: [Supabase](https://supabase.com) PostgreSQL
  - Real-time subscriptions
  - Row Level Security (RLS)
  - Auto-generated REST API
- **Storage**: Supabase Storage
  - Public bucket for images
  - CDN delivery
  - Automatic URL generation
- **Authentication**: Supabase Auth (for the admin panel)

### Development Tools

- **Version Control**: Git & GitHub
- **Package Manager**: npm
- **Code Quality**: ESLint
- **Deployment**: Vercel (CI/CD)

### Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@supabase/supabase-js": "^2.x",
    "swiper": "^11.x",
    "framer-motion": "^10.x"
  },
  "devDependencies": {
    "tailwindcss": "^3.3.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.x",
    "eslint-config-next": "^14.x"
  }
}
```

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```
┌─────────────────────┐
│      konten         │  (Homepage Hero Slider)
├─────────────────────┤
│ PK  id (uuid)       │
│     kategori (text) │  ← CHECK: wisata, budaya, kuliner
│     gambar_url      │
│     created_at      │
└─────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│  konten_wisata      │       │  konten_kuliner     │       │  konten_budaya      │
├─────────────────────┤       ├─────────────────────┤       ├─────────────────────┤
│ PK  id (uuid)       │       │ PK  id (uuid)       │       │ PK  id (uuid)       │
│     nama (text)     │       │     nama (text)     │       │     nama (text)     │
│     deskripsi       │       │     deskripsi       │       │     deskripsi       │
│     gambar_url      │       │     gambar_url      │       │     gambar_url      │
│     lokasi          │       │     lokasi          │       │     lokasi          │
│     created_at      │       │     created_at      │       │     created_at      │
└─────────────────────┘       └─────────────────────┘       └─────────────────────┘
```

### 1. Table: `konten` (Homepage Content)

```sql
create table public.konten (
  id uuid primary key default uuid_generate_v4(),
  kategori text check (kategori in ('wisata', 'budaya', 'kuliner')) not null,
  gambar_url text default '',
  created_at timestamp with time zone default now()
);

-- Indexes for performance
create index idx_konten_kategori on public.konten(kategori);
create index idx_konten_created_at on public.konten(created_at desc);
```

**Field Descriptions:**

| Field        | Type        | Constraint      | Description                       |
| ------------ | ----------- | --------------- | --------------------------------- |
| `id`         | UUID        | PRIMARY KEY     | Unique identifier, auto-generated |
| `kategori`   | TEXT        | CHECK, NOT NULL | Category: wisata/budaya/kuliner   |
| `gambar_url` | TEXT        | DEFAULT ''      | Image URL from Supabase Storage   |
| `created_at` | TIMESTAMPTZ | DEFAULT now()   | Record creation timestamp         |

**Purpose:**

- ✅ Stores images for the homepage hero slider
- ✅ The system fetches the 4 latest images per category
- ✅ Used by the LogoLoop component in every slide

**Example Query:**

```sql
-- Get the 4 latest tourism images
SELECT id, gambar_url
FROM konten
WHERE kategori = 'wisata'
ORDER BY created_at DESC
LIMIT 4;
```

#### 2. Table: `konten_wisata` (Tourism Content)

```sql
create table public.konten_wisata (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);

-- Create index for search
create index idx_wisata_nama on public.konten_wisata(nama);
create index idx_wisata_created_at on public.konten_wisata(created_at desc);
```

**Field Descriptions:**
| Field | Type | Constraint | Description |
|-------|------|------------|-----------|
| `id` | UUID | PRIMARY KEY | Unique identifier |
| `nama` | TEXT | NOT NULL | Destination name |
| `deskripsi` | TEXT | - | Full destination description |
| `gambar_url` | TEXT | - | Destination image URL |
| `lokasi` | TEXT | - | Destination address/location |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Creation timestamp |

**Purpose:**

- Stores detailed tourist destination data
- Displayed on the `/wisata` page
- Supports CRUD from the admin dashboard

#### 3. Table: `konten_kuliner` (Culinary Content)

```sql
create table public.konten_kuliner (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);

-- Create index
create index idx_kuliner_nama on public.konten_kuliner(nama);
create index idx_kuliner_created_at on public.konten_kuliner(created_at desc);
```

**Field Descriptions:**
| Field | Type | Constraint | Description |
|-------|------|------------|-----------|
| `id` | UUID | PRIMARY KEY | Unique identifier |
| `nama` | TEXT | NOT NULL | Name of the food/place to eat |
| `deskripsi` | TEXT | - | Culinary description |
| `gambar_url` | TEXT | - | Culinary image URL |
| `lokasi` | TEXT | - | Location of the place to eat |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Creation timestamp |

**Purpose:**

- Stores Banyumas culinary data
- Displayed on the `/kuliner` page
- Managed from the admin panel

#### 4. Table: `konten_budaya` (Culture Content)

```sql
create table public.konten_budaya (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);

-- Create index
create index idx_budaya_nama on public.konten_budaya(nama);
create index idx_budaya_created_at on public.konten_budaya(created_at desc);
```

**Field Descriptions:**
| Field | Type | Constraint | Description |
|-------|------|------------|-----------|
| `id` | UUID | PRIMARY KEY | Unique identifier |
| `nama` | TEXT | NOT NULL | Name of the art/tradition |
| `deskripsi` | TEXT | - | Culture description |
| `gambar_url` | TEXT | - | Culture image URL |
| `lokasi` | TEXT | - | Event/performance location |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Creation timestamp |

**Purpose:**

- Stores Banyumas culture and arts data
- Displayed on the `/budaya` page
- Managed from the admin dashboard

### Storage Configuration

#### Bucket: `images`

**Setup:**

```
Bucket Name: images
Visibility: Public
File Size Limit: 5MB (enforced on the frontend)
Allowed MIME Types: image/jpeg, image/png, image/gif, image/webp
```

**Structure:**

```
images/
├── {timestamp}-{filename}.jpg
├── {timestamp}-{filename}.png
└── {timestamp}-{filename}.webp
```

**URL Format:**

```
https://{project-id}.supabase.co/storage/v1/object/public/images/{filename}
```

**Policies:**

```sql
-- Enable public read access
create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'images' );

-- Enable authenticated insert (for admin)
create policy "Authenticated users can upload"
on storage.objects for insert
with check ( bucket_id = 'images' and auth.role() = 'authenticated' );

-- Enable authenticated delete (for admin)
create policy "Authenticated users can delete"
on storage.objects for delete
using ( bucket_id = 'images' and auth.role() = 'authenticated' );
```

---

## 🚀 Getting Started

### Prerequisites

Before you start, make sure the following are installed or available:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org))
- **npm**: v9.0.0 or higher (included with Node.js)
- **Git**: For version control ([Download](https://git-scm.com))
- **Supabase account**: Free at [supabase.com](https://supabase.com)
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com))

### Installation

#### 1. **Clone the repository**

```bash
git clone https://github.com/rifkihariyanto25/sidimas.git
cd sidimas
```

#### 2. **Install Dependencies**

```bash
# Using npm
npm install

# Or using yarn
yarn install

# Or using pnpm
pnpm install
```

**Dependencies that will be installed:**

- Next.js framework
- React & React DOM
- Supabase client library
- Swiper.js for the slider
- Framer Motion for animations
- Tailwind CSS for styling

#### 3. **Setup Environment Variables**

Create a `.env.local` file in the project root and fill it with:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Optional: Admin Credentials (for development)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
```

**How to get the Supabase credentials:**

1. Open [supabase.com](https://supabase.com) and log in
2. Create a new project or choose an existing one
3. Open **Settings** → **API**
4. Copy the **Project URL** to `NEXT_PUBLIC_SUPABASE_URL`
5. Copy the **anon/public key** to `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### 4. **Set Up the Database in Supabase**

Run the following SQL in the Supabase SQL Editor:

```sql
-- ===============================================
-- SIDIMAS Database Schema Setup
-- ===============================================

-- 1. Enable UUID extension
create extension if not exists "uuid-ossp";

-- 2. Create konten table (Homepage)
create table public.konten (
  id uuid primary key default uuid_generate_v4(),
  kategori text check (kategori in ('wisata', 'budaya', 'kuliner')) not null,
  gambar_url text default '',
  created_at timestamp with time zone default now()
);

-- 3. Create konten_wisata table
create table public.konten_wisata (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);

-- 4. Create konten_kuliner table
create table public.konten_kuliner (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);

-- 5. Create konten_budaya table
create table public.konten_budaya (
  id uuid primary key default uuid_generate_v4(),
  nama text not null,
  deskripsi text,
  gambar_url text,
  lokasi text,
  created_at timestamp with time zone default now()
);
```

#### 5. **Set Up the Storage Bucket**

In the Supabase Dashboard:

- Open **Storage**
- Click **New Bucket**
- Name: `images`
- Check **Public bucket**
- Click **Create bucket**

#### 6. **Run the Development Server**

```bash
npm run dev
```

The server runs at [http://localhost:3000](http://localhost:3000)

**Expected output:**

```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.5s
```

#### 7. **Verify Installation**

Open a browser and test:

- ✅ Homepage: `http://localhost:3000`
- ✅ Wisata: `http://localhost:3000/wisata`
- ✅ Kuliner: `http://localhost:3000/kuliner`
- ✅ Budaya: `http://localhost:3000/budaya`
- ✅ Admin Login: `http://localhost:3000/admin/login`
- ✅ Admin Dashboard: `http://localhost:3000/admin`

---

## 📂 Folder Structure

```
sidimas/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── admin/       # Admin panel
│   │   │   ├── page.js
│   │   │   └── login/
│   │   ├── wisata/      # Tourism page
│   │   ├── kuliner/     # Culinary page
│   │   ├── budaya/      # Culture page
│   │   ├── components/  # Reusable components
│   │   │   ├── AdminDashboard.js
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── LogoLoop.js
│   │   ├── layout.js    # Root layout
│   │   ├── page.js      # Homepage
│   │   └── globals.css  # Global styles
│   └── lib/
│       └── supabase.js  # Supabase client config
├── .env.local           # Environment variables
└── package.json
```

## 🔐 Admin Panel

### Login Credentials

**Development Mode:**

- URL: `http://localhost:3000/admin/login`
- Username: (as set in `.env.local`)
- Password: (as set in `.env.local`)

**Production:**

- Use Supabase Authentication
- Set up users through Supabase Dashboard → Authentication

### Admin Features

#### 1. **Dashboard (🏠 Homepage Management)**

**Purpose:**

- Manages the homepage hero slider content
- Uploads images for 3 categories: Wisata, Kuliner, Budaya
- Each category displays its 4 latest images in LogoLoop

**How to Use:**

1. Log in to the admin panel
2. Click the **Dashboard** menu in the sidebar
3. Choose a **Kategori** (Category) from the dropdown (Wisata/Kuliner/Budaya)
4. Click **Choose File** and select an image (max 5MB)
5. The image preview appears
6. Click **Tambah** (Add) to upload
7. The image is saved to the Supabase Storage bucket `images`
8. The image URL is saved to the `konten` database table
9. The homepage updates automatically with the new image

**Validation:**

- ✅ Format: JPG, JPEG, PNG, GIF, WebP
- ✅ Size: Maximum 5MB
- ✅ Category: Must be selected

#### 2. **Wisata Management**

**Purpose:**

- CRUD for Banyumas tourist destinations
- Form: Name, Description, Location, Image Upload

**Workflow:**

```
Add → Fill Form → Upload Image → Submit
      ↓
   Database: konten_wisata table
      ↓
   Display: /wisata page
```

#### 3. **Kuliner Management**

**Purpose:**

- CRUD for food and places to eat
- Form: Name, Description, Location, Image Upload

**Workflow:**

```
Add → Fill Form → Upload Image → Submit
      ↓
   Database: konten_kuliner table
      ↓
   Display: /kuliner page
```

#### 4. **Budaya Management**

**Purpose:**

- CRUD for local arts and culture
- Form: Name, Description, Location, Image Upload

**Workflow:**

```
Add → Fill Form → Upload Image → Submit
      ↓
   Database: konten_budaya table
      ↓
   Display: /budaya page
```

### Image Upload

- Maximum size: 5MB
- Format: JPG, JPEG, PNG, GIF, WebP
- Automatically saved in the Supabase Storage bucket `images`

## 🌐 Deployment

### Deploy to Vercel (Recommended)

#### Method 1: Via GitHub (Automatic)

1. **Push to GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Import in Vercel**

   - Open [vercel.com](https://vercel.com)
   - Log in with your GitHub account
   - Click **Add New** → **Project**
   - Import the `rifkihariyanto25/sidimas` repository
   - Click **Import**

3. **Configure Project**

   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

4. **Add Environment Variables**

   Click **Environment Variables** and add:

   ```
   NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your-anon-key
   ```

5. **Deploy**
   - Click **Deploy**
   - Wait for the build to finish (~2-3 minutes)
   - Done! 🎉

#### Method 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy production
vercel --prod
```

### Post-Deployment Checklist

- ✅ Check homepage: `https://your-app.vercel.app`
- ✅ Test hero slider functionality
- ✅ Test admin login
- ✅ Test image upload
- ✅ Verify database connection
- ✅ Check mobile responsiveness
- ✅ Test all navigation links

### Environment Variables in Vercel

In **Vercel Dashboard** → **Settings** → **Environment Variables**:

| Key                             | Value                     | Environment                      |
| ------------------------------- | ------------------------- | -------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | `https://xxx.supabase.co` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJxxx...`               | Production, Preview, Development |

### Custom Domain (Optional)

1. Open **Vercel Dashboard** → **Settings** → **Domains**
2. Click **Add Domain**
3. Enter the domain (example: `sidimas.com`)
4. Follow the DNS configuration instructions
5. Wait for DNS propagation (~24 hours)

---

## 📖 Usage Guide

### For Visitors (Public)

#### 1. **Exploring the Homepage**

- Open the website
- The hero slider changes automatically every 5 seconds
- See the showcase of 3 categories: Wisata, Kuliner, Budaya
- Click a slide to go to its category page

#### 2. **Opening the Category Pages**

**Tourism (Wisata):**

- Click **Wisata** in the navbar or the Wisata slide
- Browse Banyumas tourist destinations
- See the details: name, description, location, image

**Culinary (Kuliner):**

- Click **Kuliner** in the navbar or the Kuliner slide
- Explore Banyumas specialties
- Information on places to eat and signature dishes

**Culture (Budaya):**

- Click **Budaya** in the navbar or the Budaya slide
- Learn about local arts and traditions
- Banyumas culture timeline

### For Admins

#### 1. **Admin Login**

```
URL: /admin/login
Username: (as configured)
Password: (as configured)
```

**Steps:**

1. Open `/admin/login`
2. Enter the username and password
3. Click **Login**
4. You are redirected to the admin dashboard

#### 2. **Adding Homepage Content (Dashboard)**

**Goal:** Fill the hero slider with category images

**Step-by-step:**

1. In the sidebar, click **Dashboard** (🏠 icon)
2. Choose a **Kategori** (Category) from the dropdown:
   - Wisata
   - Kuliner
   - Budaya
3. Click **Choose File**
4. Select an image (JPG/PNG, max 5MB)
5. The preview appears automatically
6. Click **Tambah** (Add)
7. Loading... Uploading to Supabase Storage
8. Success! The image appears in the list
9. Refresh the homepage → The image appears in LogoLoop

**Edit/Delete:**

- **Edit**: Click the ✏️ button → Upload a new image → Save
- **Hapus** (Delete): Click the 🗑️ button → Confirm → Delete

#### 3. **Managing Tourism Content (Wisata)**

**Step-by-step:**

1. Click **Wisata** in the sidebar
2. View the list of existing tourism content
3. Click **Tambah Wisata** (Add Tourism, green + button)
4. Fill in the form:
   - **Name**: Destination name (example: "Curug Cipendok")
   - **Description**: Full destination description
   - **Location**: Full address (example: "Cilongok, Banyumas")
   - **Image**: Upload a photo of the destination
5. The image preview appears
6. Click **Tambah** (Add)
7. The data is saved to the `konten_wisata` table
8. The content appears on the `/wisata` page

**Edit Content:**

1. Click the **Edit** button (✏️) on an item
2. The form is filled with the existing data
3. Change the fields you want
4. Upload a new image (optional)
5. Click **Update**

**Delete Content:**

1. Click the **Hapus** (Delete) button (🗑️)
2. Confirm the deletion
3. The data and image are permanently deleted

#### 4. **Managing Culinary Content (Kuliner)**

**Same workflow as Wisata:**

- Sidebar → **Kuliner**
- Form: Name, Description, Location, Image
- Table: `konten_kuliner`
- Display: `/kuliner` page

#### 5. **Managing Culture Content (Budaya)**

**Same workflow as Wisata:**

- Sidebar → **Budaya**
- Form: Name, Description, Location, Image
- Table: `konten_budaya`
- Display: `/budaya` page

### Tips & Best Practices

#### Image Upload

✅ **DO:**

- Use high-quality images (min 1280x720px)
- Compress images before uploading (use TinyPNG)
- Use JPG for photos, PNG for logos/graphics
- Give files descriptive names (`curug-cipendok.jpg`)

❌ **DON'T:**

- Upload images > 5MB
- Use blurry/low-quality images
- Upload files with random names (`IMG_1234.jpg`)

#### Content Writing

✅ **DO:**

- Write informative and engaging descriptions
- Include important information (opening hours, prices, access)
- Use proper and correct Indonesian
- Add keywords for SEO

❌ **DON'T:**

- Copy-paste from other websites
- Write descriptions that are too short
- Overuse informal language/slang

---

## 🔧 Troubleshooting

### Common Issues

#### 1. **Build Error: Module not found**

**Error:**

```
Module not found: Can't resolve '@/lib/supabase'
```

**Solution:**

```bash
# Check jsconfig.json exists
# Verify paths configuration
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### 2. **Supabase Connection Error**

**Error:**

```
Error: Invalid Supabase URL
```

**Solution:**

1. Check `.env.local` file exists
2. Verify `NEXT_PUBLIC_SUPABASE_URL` format
3. Ensure no trailing slash in URL
4. Restart dev server: `npm run dev`

#### 3. **Image Upload Failed**

**Error:**

```
Bucket not found: images
```

**Solution:**

1. Open Supabase Dashboard → Storage
2. Create bucket named `images`
3. **IMPORTANT:** Check **Public bucket**
4. Retry upload

#### 4. **Hero Slider Images Not Showing**

**Diagnosis:**

```javascript
// Open browser console (F12)
// Check logs:
console.log("📸 Wisata data:", data); // Should show array
```

**Possible Causes:**

- ❌ Database table `konten` empty
- ❌ `gambar_url` field null/empty
- ❌ Supabase RLS blocking query
- ❌ Wrong bucket permissions

**Solution:**

1. Check database has data:
   ```sql
   SELECT * FROM konten WHERE kategori = 'wisata';
   ```
2. Verify `gambar_url` has valid URLs
3. Check Supabase RLS policies
4. Ensure bucket `images` is public

#### 5. **Vercel Deployment Failed**

**Error:**

```
Error: NEXT_PUBLIC_SUPABASE_URL is not defined
```

**Solution:**

1. Vercel Dashboard → Project → Settings → Environment Variables
2. Add missing variables
3. Redeploy: **Deployments** → **...** → **Redeploy**

### Debug Mode

Enable console logs for debugging:

```javascript
// src/app/page.js
useEffect(() => {
  const fetchData = async () => {
    console.log("🔍 Fetching data...");
    const { data, error } = await supabase.from("konten").select("*");
    console.log("📊 Data:", data);
    console.log("❌ Error:", error);
  };
  fetchData();
}, []);
```

---

## 🚀 Performance Optimization

### Current Optimizations

1. **Next.js Image Component**

   - Automatic image optimization
   - Lazy loading by default
   - Responsive images with srcset

2. **Code Splitting**

   - Automatic route-based splitting
   - Dynamic imports for heavy components

3. **Static Generation**
   - Pre-render pages at build time
   - Faster page loads

### Further Optimizations (TODO)

- [ ] Implement ISR (Incremental Static Regeneration)
- [ ] Add image blur placeholders
- [ ] Implement pagination for large datasets
- [ ] Add service worker for offline support
- [ ] Optimize bundle size with tree shaking
- [ ] Implement Redis caching for Supabase queries

---

## 📊 Project Statistics

| Metric              | Value                                                    |
| ------------------- | -------------------------------------------------------- |
| **Lines of Code**   | ~5,000+                                                  |
| **Components**      | 10+                                                      |
| **Pages**           | 7                                                        |
| **Database Tables** | 4                                                        |
| **Tech Stack**      | Next.js + Supabase                                       |
| **Deployment**      | Vercel (Production)                                      |
| **Live URL**        | [sidimas-six.vercel.app](https://sidimas-six.vercel.app) |

---

## 🏆 Competition Information

**Project:** SIDIMAS - Sistem Informasi Digital Banyumas  
**Team:** Asal Masuk  
**Institution:** Telkom University Purwokerto  
**Category:** Web Development / Digital Innovation  
**Target:** Digitalization of tourism in Banyumas Regency

### 🎯 Project Strengths

1. ✅ **Real-time Content Management** - Admins can update content at any time
2. ✅ **Responsive Design** - Optimal on all devices
3. ✅ **Modern Tech Stack** - Next.js 14 + Supabase
4. ✅ **SEO Optimized** - For maximum visibility
5. ✅ **Scalable Architecture** - Ready for growth
6. ✅ **User-friendly Interface** - Easy for everyone to use
7. ✅ **Cloud Deployment** - Hosted on Vercel with a global CDN

---

## 🤝 Contributing

Contributions are welcome! This project is open to contributions.

### How to Contribute

1. **Fork repository**
2. **Create feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open Pull Request**

### Contribution Guidelines

- ✅ Follow existing code style
- ✅ Write descriptive commit messages
- ✅ Test your changes locally
- ✅ Update documentation if needed
- ✅ Ensure no breaking changes

---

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

---

## 📞 Contact & Support

<div align="center">

**🌐 Live Website:** [https://sidimas-six.vercel.app](https://sidimas-six.vercel.app)
**🌐 Admin Panel:** [https://sidimas-six.vercel.app/admin/login](https://sidimas-six.vercel.app/admin/login)

**📧 Email:** hariyantorifki25@gmail.com  
**💻 GitHub:** [rifkihariyanto25/sidimas](https://github.com/rifkihariyanto25/sidimas)  
**🎓 Institution:** Telkom University Purwokerto

</div>

---

## 🙏 Acknowledgments

Thank you to:

- **Next.js Team** - A powerful React framework
- **Supabase** - An amazing Backend-as-a-Service
- **Tailwind CSS** - A CSS framework that makes styling easier
- **Vercel** - A fast and reliable deployment platform
- **Banyumas Regency** - For the data and support
- **Telkom University Purwokerto** - Academic support and facilities
- **Competition Judges** - The opportunity to participate

---

<div align="center">

### 🌟 Made with ❤️ for Banyumas Regency

**Explore the Beauty of Bumi Ngapak**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-success?style=for-the-badge)](https://sidimas-six.vercel.app)
[![Admin Panel](https://img.shields.io/badge/🔐_Admin-Login_Here-blue?style=for-the-badge)](https://sidimas-six.vercel.app/admin/login)

---

**⭐ Star this repo if you find it helpful!**

[![GitHub stars](https://img.shields.io/github/stars/rifkihariyanto25/sidimas?style=social)](https://github.com/rifkihariyanto25/sidimas)
[![GitHub forks](https://img.shields.io/github/forks/rifkihariyanto25/sidimas?style=social)](https://github.com/rifkihariyanto25/sidimas/fork)
[![GitHub watchers](https://img.shields.io/github/watchers/rifkihariyanto25/sidimas?style=social)](https://github.com/rifkihariyanto25/sidimas)

---

**© 2025 Team Asal Masuk - Telkom University Purwokerto**

_Competition Project - SIDIMAS: Digitalizing Banyumas Tourism_

</div>
