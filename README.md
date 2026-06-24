# LifeOS

A **local-first, AI-powered personal operating system** for managing your digital life — notes, bookmarks, projects, ideas, and more. Built one module at a time.

> Status: **Module 1 (Authentication)** ✅ · Modules 2–12 scaffolded as "coming soon"

## Tech stack

| Layer        | Choice                                   |
| ------------ | ---------------------------------------- |
| Framework    | Next.js (App Router) + TypeScript        |
| Styling      | Tailwind CSS v4 + shadcn-style UI        |
| Auth / DB    | Supabase (free tier)                     |
| State        | Zustand                                  |
| AI           | GLM 5.2 (later modules)                  |
| Hosting      | Cloudflare Pages                         |

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a free Supabase project at <https://supabase.com> (no credit card needed), then copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

> **Demo mode:** if you skip this, the app still runs — every page renders in a read-only "demo" shell so you can explore the UI without a backend.

### 3. Supabase Auth setup

In your Supabase dashboard → **Authentication → URL Configuration**:
- Set the **Site URL** to `http://localhost:3000`
- Add `http://localhost:3000/auth/callback` to **Redirect URLs**

For Google login, enable the Google provider under **Authentication → Providers** (optional).

### 4. Run the dev server

```bash
npm run dev
```

Open <http://localhost:3000>.

## What's built (Module 1)

- **Login** (`/login`) — email + password, Google OAuth, friendly error mapping
- **Signup** (`/signup`) — with email-confirmation flow handling
- **Forgot password** (`/forgot-password`) — sends a reset link
- **OAuth callback** (`/auth/callback`) — exchanges codes from email/OAuth links
- **Protected routes** — middleware guards `/(app)`, refreshes the session on every request
- **Session persistence** — cookie-based SSR auth survives reloads
- **App shell** — responsive sidebar + topbar, dark mode, user menu with sign-out
- **Home dashboard** — greets the user, lists all modules

## Project structure

```
src/
├─ app/
│  ├─ (auth)/            # unauthenticated: login, signup, forgot-password
│  ├─ (app)/             # authenticated: home + all module routes
│  ├─ auth/callback/     # OAuth/email redirect handler
│  ├─ layout.tsx         # root layout + theme provider
│  └─ page.tsx           # redirects to /home
├─ components/
│  ├─ ui/                # reusable primitives (Button, Card, Input…)
│  └─ layout/            # Sidebar, Topbar, AppShell, theme, nav
├─ lib/
│  ├─ supabase/          # client.ts, server.ts, middleware.ts
│  ├─ auth.ts            # shared auth helpers
│  ├─ env.ts             # centralized env access
│  └─ utils.ts           # cn(), formatters
└─ hooks/
   └─ use-user.ts        # client-side session reader
```

## Roadmap

- [x] **Module 1** — Authentication
- [ ] **Module 2** — Memory System
- [ ] **Module 3** — Bookmark Brain (AI summaries)
- [ ] **Module 4** — AI Search
- [ ] **Module 5** — Projects
- [ ] **Module 6** — Workspace
- [ ] **Module 7** — Timeline
- [ ] **Module 8** — Graph View
- [ ] **Module 9** — Automations
- [ ] **Module 10** — Browser Extension
- [ ] **Module 11** — Settings
- [ ] **Module 12** — PWA

## License

MIT
