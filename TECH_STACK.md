# TECH_STACK.md - Quick-Setup AI Learning Platform

## 1. Environment & Framework Specifications

Node.js: v20.x (LTS) - Mandatory for compatibility with Next.js 14 and Supabase SSR.

Framework: Next.js 14 (App Router)

All routes MUST use the app/ directory structure.

Server Components are the default. Use Client Components ONLY for interactivity (hooks, event listeners).

Language: TypeScript 5.x

strict: true in tsconfig.json.

No any type allowed. Use unknown or define specific interfaces.

Package Manager: npm (Standardized for the 3-month MVP).

## 2. UI & Styling Conventions

Styling: Tailwind CSS (Utility-first).

No custom CSS files except for globals.css.

Use Tailwind's @layer directive for repeated patterns.

Components: Shadcn UI (Radix UI Primitives).

Installed via npx shadcn-ui@latest add [component].

Customizations should happen directly in the component files in @/components/ui.

Icons: Lucide React.

Responsive Design: Mobile-first approach.

Use sm:, md:, lg:, xl: breakpoints strictly.

Theming: Support for Dark/Light mode using next-themes.

## 3. Backend & Database Specs

Provider: Supabase (PostgreSQL, Auth, Storage).

Authentication:

Use @supabase/ssr package for handling sessions.

Implement Middleware-based session refreshing in middleware.ts.

Client-side auth via createBrowserClient.

Server-side auth via createServerClient (for Server Components, Actions, and Route Handlers).

Database Rules:

RLS (Row Level Security): MUST be enabled on every table. No exceptions.

Schema: Use migrations or the Supabase SQL editor; do not perform manual schema changes in production without a script.

Types: Use supabase gen types typescript to keep local types synced with the DB schema.

## 4. Strict Coding Rules for AI & Developers

### File & Folder Architecture

app/: Routing and Layouts.

Sub-folders for routes (e.g., app/(auth)/login/page.tsx).

components/:

ui/: Shadcn generated components.

shared/: Reusable site-wide components (Navbar, Footer).

features/: Specific logic-heavy components (e.g., features/guides/GuideViewer.tsx).

lib/: Utility functions and shared clients (e.g., lib/supabase.ts, lib/utils.ts).

hooks/: Custom React hooks.

types/: Global TypeScript definitions.

### Component Guidelines

Server Components: Keep logic here (fetching data, accessing DB).

Client Components: "Leaf-only" strategy. Push interactivity as far down the tree as possible. Mark with 'use client' at the very top.

Server Actions: Use for all mutations (Form submissions, DB updates). Define in app/actions.ts or local actions.ts.

### Naming Conventions

Components: PascalCase (e.g., GuideCard.tsx).

Hooks: camelCase with use prefix (e.g., useAuth.ts).

Folders: kebab-case (e.g., quick-setup-guides).

Utilities: camelCase (e.g., formatDate.ts).

### Error Handling

Use error.tsx in the App Router for boundary-level catching.

Always wrap Server Actions in try/catch blocks and return a standardized result object: { success: boolean, data?: any, error?: string }.

### Performance

Use next/image for all images.

Implement Suspense boundaries for data-heavy components to ensure fast initial page loads.