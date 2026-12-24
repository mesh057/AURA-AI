# TechPulse — expanded full-stack starter

TechPulse is a responsive technology news and explainers platform built with Next.js 15, React, TypeScript, Tailwind CSS, Supabase and OpenAI.

## Included in this version
- Responsive editorial homepage, categories, article pages and search
- AI article summarizer using OpenAI API
- RSS reader endpoint for configured feeds
- Supabase email/password signup, login, callback and password-reset request
- Account dashboard
- Supabase-backed bookmarks API
- Newsletter subscription API (database-backed; requires server-only Supabase service-role key)
- Protected admin dashboard and role-checked article CRUD API
- PostgreSQL schema with Row Level Security policies
- Setup and deployment documentation

## Requirements
- Node.js 20+
- npm
- Supabase project
- OpenAI API key for AI summaries

## 1. Install
```bash
npm install
```

## 2. Configure environment
Copy `.env.example` to `.env.local` and set:
```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_SERVICE_ROLE_KEY
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
```

## 3. Set up database
In Supabase SQL Editor, run `supabase/schema.sql`.

After creating your account, promote your own profile to admin from the Supabase SQL editor:
```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'YOUR_EMAIL');
```
Do not make this role editable by ordinary users. Keep the service-role key server-only if you add server-side admin operations.

## 4. Configure authentication
In Supabase Authentication settings:
- Enable email/password authentication.
- Set the site URL to your local or production URL.
- Add `http://localhost:3000/auth/callback` and your production callback URL to allowed redirects.
- Configure SMTP for reliable confirmation and password-reset emails.

## 5. Run locally
```bash
npm run dev
```
Open http://localhost:3000.

## 6. Build
```bash
npm run typecheck
npm run build
npm start
```

## API endpoints
- `GET /api/news` — reads configured RSS feeds.
- `POST /api/summarize` — AI summary; JSON `{ "title": "...", "content": "..." }`.
- `GET /api/bookmarks` — current user's saved article IDs.
- `POST /api/bookmarks` — JSON `{ "articleId": "..." }`.
- `DELETE /api/bookmarks` — JSON `{ "articleId": "..." }`.
- `POST /api/newsletter` — JSON `{ "email": "...", "topics": [] }`; requires database setup.
- `/api/admin/articles` — protected admin article CRUD API.

## Important production checklist
This is an expanded implementation starter, not a guarantee of production readiness. Before public launch:
- Add a complete admin editor interface and editorial moderation workflow.
- Connect a real email delivery provider and unsubscribe confirmation flow.
- Configure a secure, abuse-resistant newsletter signup path. The signup route uses a server-only Supabase service-role key; never expose this key in browser code.
- Add persistent article rendering from the `articles` table (the starter homepage still includes sample editorial data).
- Add durable rate limiting (Redis or an edge-compatible rate-limit service) to AI, search and newsletter endpoints.
- Add upload scanning, file size limits and storage policies if you add media uploads.
- Configure monitoring, backups, analytics, privacy notices and cookie controls.
- Review RSS feed terms and publisher licensing before displaying excerpts or reusing images.
- Add tests and perform a security review.

The admin route is protected by checking the profile role on the server. The admin article API supports create, list, update and delete operations. The initial admin must be promoted through the Supabase SQL editor as documented above.
