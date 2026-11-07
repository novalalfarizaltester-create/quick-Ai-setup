# Quick-Setup AI - Learning Platform

An interactive, open-source learning platform providing step-by-step setup guides, reproducible environments, and cheatsheets for deploying modern AI models, engines, and developer tools.

---

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router, Server Components & Server Actions)
- **Language**: TypeScript 5.x (Strict mode enabled, zero `any` types)
- **Styling**: Tailwind CSS & Shadcn UI (Zinc theme, Lucide Icons)
- **Backend & Database**: Supabase (PostgreSQL with RLS, Auth via `@supabase/ssr`, Storage)
- **State & Theming**: Next Themes (Dark/Light mode support)

---

## 📁 Architecture Overview

```
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx        # Sign-in page
│   │   └── signup/page.tsx       # Registration page
│   ├── actions/
│   │   ├── auth.ts               # Auth server actions (login, signup, logout)
│   │   ├── progress.ts           # User progress tracking server action
│   │   └── admin/
│   │       ├── tools.ts          # Admin tools CRUD server actions
│   │       └── guides.ts         # Admin guide & steps atomic upsert actions
│   ├── admin/
│   │   ├── layout.tsx            # Admin role-gated layout (403 forbidden guard)
│   │   └── tools/new/page.tsx    # Admin tool & guide publisher form
│   ├── dashboard/page.tsx        # User dashboard with progress stats
│   ├── tools/
│   │   ├── page.tsx              # Public tools catalog with search & filter
│   │   ├── loading.tsx           # Skeleton loading state
│   │   └── [slug]/
│   │       ├── page.tsx          # Dynamic guide detail viewer
│   │       └── loading.tsx       # Guide skeleton loader
│   ├── layout.tsx                # App shell with responsive Navbar & Footer
│   └── page.tsx                  # Landing / Home page
├── components/
│   ├── admin/GuideEditorForm.tsx # Admin guide authoring form with dynamic steps
│   ├── auth/AuthForm.tsx         # Unified login & signup form
│   ├── dashboard/ProgressOverview.tsx # Progress stats & resume links
│   ├── guides/
│   │   ├── CheatSheetModal.tsx   # Consolidated copy-all cheatsheet modal
│   │   ├── CodeSnippet.tsx       # Syntax snippet with 1-click clipboard copy
│   │   ├── GuideCompletionToggle.tsx # Optimistic progress tracking toggle
│   │   ├── GuideViewer.tsx       # Stepper & All-steps viewer with progress bar
│   │   └── StepCard.tsx          # Step card renderer
│   ├── shared/
│   │   ├── Navbar.tsx            # Sticky header with auth status
│   │   └── Footer.tsx            # Platform metadata & quick links
│   ├── tools/
│   │   ├── ToolCard.tsx          # Tool card with status badges & CTAs
│   │   ├── ToolFilters.tsx       # Debounced URL-driven search & category filter
│   │   └── ToolGrid.tsx          # Responsive grid with empty state
│   └── ui/                       # Shadcn UI primitives (button, card, dialog, tabs, etc.)
├── lib/
│   ├── auth/admin.ts             # assertAdmin() server guard
│   ├── data/
│   │   ├── tools.ts              # getTools() query layer
│   │   ├── guides.ts             # getToolBySlug() query layer
│   │   └── dashboard.ts          # getUserProgressDashboard() query layer
│   ├── supabase/
│   │   ├── client.ts             # Browser client via @supabase/ssr
│   │   ├── server.ts             # Server client reading/writing cookies
│   │   └── middleware.ts         # Session token refresher
│   └── utils.ts                  # cn() class merge helper
├── supabase/
│   ├── seed.sql                  # Seed data for Ollama, vLLM, Cursor, etc.
│   └── schema.sql                # PostgreSQL DDL with RLS & update triggers
├── types/
│   ├── index.ts                  # Domain & API ActionResponse contracts
│   └── supabase.ts               # Database schemas and table definitions
└── middleware.ts                 # Route middleware for auth session sync
```

---

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js `v20.x` or `v22.x`
- npm `v9+`
- A Supabase project (Free Tier or Self-Hosted)

### 2. Environment Configuration
Copy `.env.example` to `.env.local` and add your Supabase credentials:
```bash
cp .env.example .env.local
```

Fill in:
```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-public-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-secret-key>
```

### 3. Database Deployment & Seeding
1. Open your Supabase project's **SQL Editor**.
2. Run `schema.sql` to create enums, tables, indexes, triggers, and Row Level Security (RLS) policies.
3. Run `supabase/seed.sql` to populate initial AI tools and comprehensive setup guides for **Ollama**, **vLLM**, and **Cursor IDE**.
4. (Optional) Run the trigger from `RECOMMENDATIONS.md` for automatic user profile creation upon signup.

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing & Validation

```bash
# Type check TypeScript without compilation
npm run type-check

# Production build verification
npm run build
```
