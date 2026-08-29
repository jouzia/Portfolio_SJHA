# Jouzia Portfolio — Final + Content Studio

A cinematic recruiter-facing portfolio with smooth motion, moving skills/certificates, live project previews, credential focus states, and a private `/admin` Content Studio.

## Public site

```bash
npm install
npm run dev
```

## Content Studio

Open:

`http://localhost:5173/admin`

The public site does not expose an editor over the main navigation. The footer includes a small **CONTENT STUDIO** link.

### One-time Supabase setup

1. Create/open your Supabase project.
2. In Supabase SQL Editor, run **`supabase-schema.sql`**.
3. In Supabase Authentication, create your admin user (email + password).
4. Copy `.env.example` to `.env` and fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Restart Vite.
6. Visit `/admin` and sign in.

### What you can edit

- Projects: title, category, tags, description, live URL, GitHub URL, image, featured/published state.
- Certificates: title, issuer, date, category, credential URL, image, description, published state.
- **Upload Image** stores images in the `portfolio-assets` Supabase Storage bucket and automatically fills the image URL.
- Edit and delete existing entries from the library.

### Important

The public site still has static fallback content from `src/data.js`, so it works before Supabase is configured. Once Supabase has published records, those records are used by the public portfolio.

Graduation year is intentionally not displayed.
