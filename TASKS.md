# TASKS.md - Sprint Backlog & AI Assistant Execution Guide

This document contains the step-by-step implementation tasks for the Quick-Setup AI Learning Platform. Each task is designed to be self-contained so that it can be fed directly to an AI coding assistant (Cursor, Windsurf, Copilot) with exact inputs, outputs, and validation criteria.





## Sprint 1: Project Initialization, Database & Authentication

### TASK-1.1: Next.js 14 App Router & Core Configuration

Target Files: package.json, tsconfig.json, next.config.mjs, .env.example

Prerequisites: TECH_STACK.md

Acceptance Criteria:

Next.js 14.x initialized with App Router and TypeScript in strict mode.

Tailwind CSS installed and configured in tailwind.config.ts.

.env.example created with keys: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY.

Application builds clean with npm run build.

### TASK-1.2: Shadcn UI & Component Architecture Setup

Target Files: components.json, app/globals.css, lib/utils.ts, components/ui/*

Prerequisites: TASK-1.1, TECH_STACK.md

Acceptance Criteria:

shadcn-ui initialized with New York style and zinc base color.

Standard helper cn(...) created in lib/utils.ts.

Baseline UI primitives installed: button, card, input, badge, tabs, dialog, skeleton.

Lucide React icons installed and ready for consumption.

### TASK-1.3: Supabase SSR Client & Server Utilities

Target Files: lib/supabase/client.ts, lib/supabase/server.ts, lib/supabase/middleware.ts, middleware.ts

Prerequisites: TASK-1.1, TECH_STACK.md

Acceptance Criteria:

Browser client created using createBrowserClient from @supabase/ssr.

Server client created using createServerClient reading/writing cookies via next/headers.

Next.js middleware.ts configured to refresh user sessions on every navigation.

### TASK-1.4: Database Schema Verification & Types Generation

Target Files: types/index.ts, types/supabase.ts

Prerequisites: schema.sql, types/index.ts

Acceptance Criteria:

Supabase database schema deployed using schema.sql.

All RLS policies validated and active on profiles, ai_tools, guides, guide_steps, and user_progress.

Supabase CLI or exported types match types/index.ts.

### TASK-1.5: Authentication Pages & Server Actions

Target Files: app/(auth)/login/page.tsx, app/(auth)/signup/page.tsx, app/actions/auth.ts, components/auth/AuthForm.tsx

Prerequisites: TASK-1.2, TASK-1.3, API_SPEC.md

Acceptance Criteria:

Server actions login, signup, and logout implemented using Supabase SSR.

Clean UI with email/password input fields and error toast alerts.

Automatic redirect to /dashboard upon successful authentication.





## Sprint 2: Core Shell & Data Access Layer

### TASK-2.1: Global Layout, App Shell & Navigation

Target Files: app/layout.tsx, components/shared/Navbar.tsx, components/shared/Footer.tsx

Prerequisites: TASK-1.2, TASK-1.5

Acceptance Criteria:

Responsive header with Logo, Tools Catalog link, and Auth Status badge (Sign In vs Avatar/Sign Out).

Footer with platform metadata, quick links, and responsive grid.

Server-side session verification in app/layout.tsx passing auth state to navigation.

### TASK-2.2: Public Tools & Guides Query Layer

Target Files: lib/data/tools.ts, lib/data/guides.ts

Prerequisites: TASK-1.3, types/index.ts, API_SPEC.md

Acceptance Criteria:

getTools(params) query created fetching tools with search, category, and status filters.

getToolBySlug(slug) query implemented returning tool metadata, associated guide, and ordered steps (step_number ASC).

Strict typing using ActionResponse<T> pattern with error trapping.

### TASK-2.3: Database Seed Script

Target Files: supabase/seed.sql or scripts/seed.ts

Prerequisites: schema.sql

Acceptance Criteria:

At least 5 AI tools inserted (e.g., Ollama, vLLM, LangChain, Cursor, Automatic1111).

At least 3 complete step-by-step guides with 4-6 steps each, containing code snippets and markdown text.





## Sprint 3: AI Tool Registry & Discovery Engine

### TASK-3.1: Tool Catalog Grid & Search UI

Target Files: app/tools/page.tsx, components/tools/ToolGrid.tsx, components/tools/ToolCard.tsx

Prerequisites: TASK-2.1, TASK-2.2

Acceptance Criteria:

Server Component rendering tools in responsive grid (1 column mobile, 2 tablet, 3 desktop).

Each card displays Tool Name, Category Badge, Status (STABLE vs BETA), Description summary, and CTA link.

Loading skeleton states displayed via app/tools/loading.tsx.

### TASK-3.2: Filter & Search Client Controls

Target Files: components/tools/ToolFilters.tsx

Prerequisites: TASK-3.1

Acceptance Criteria:

URL search params-driven search input (debounced by 300ms).

Category dropdown filter and Status filter pills updating URL query without full page reload.

Reset filters button clearing query parameters.





## Sprint 4: Interactive Step-by-Step Guide Viewer

### TASK-4.1: Guide Page Layout & Metadata

Target Files: app/tools/[slug]/page.tsx, app/tools/[slug]/loading.tsx

Prerequisites: TASK-2.2, TASK-3.1

Acceptance Criteria:

Dynamic Server Component loading tool and guide data by slug.

Renders 404 via notFound() if slug does not exist.

Displays tool header, difficulty badge, estimated completion time, and external documentation link.

### TASK-4.2: Step-by-Step Stepper & Content Viewer

Target Files: components/guides/GuideViewer.tsx, components/guides/StepCard.tsx

Prerequisites: TASK-4.1

Acceptance Criteria:

Visual step progress bar (Step X of Y).

Ability to navigate sequentially ("Next Step", "Previous Step") or click step indicators.

Markdown rendered safely with headings, bullet points, and callout alerts.

### TASK-4.3: Interactive Code Snippet with Copy Action

Target Files: components/guides/CodeSnippet.tsx

Prerequisites: TASK-4.2

Acceptance Criteria:

Syntax-highlighted code block with line numbering.

One-click "Copy to Clipboard" button with transient checkmark confirmation (2 seconds).

Support for multi-line bash commands and configuration YAML/JSON files.

### TASK-4.4: Quick Cheat Sheet Component

Target Files: components/guides/CheatSheetModal.tsx

Prerequisites: TASK-4.2

Acceptance Criteria:

Modal or drawer summarizing all commands and code snippets in a single consolidated list.

"Copy All" or browser print-friendly styles (@media print).





## Sprint 5: User Progress Engine & Quality Assurance

### TASK-5.1: Progress Server Action

Target Files: app/actions/progress.ts

Prerequisites: TASK-1.3, API_SPEC.md, schema.sql

Acceptance Criteria:

Server Action updateGuideProgress({ guideId, status }) verifying user session.

Upserts into user_progress and updates completed_at timestamp.

Returns ActionResponse<UserProgress> adhering to API_SPEC.md.

### TASK-5.2: In-Guide Progress Completion Button

Target Files: components/guides/GuideCompletionToggle.tsx

Prerequisites: TASK-4.2, TASK-5.1

Acceptance Criteria:

Toggle or checkbox allowing authenticated users to mark guide as IN_PROGRESS or COMPLETED.

Optimistic UI updates with rollback on failure.

Prompts unauthenticated users to Sign In via modal/redirect before saving progress.

### TASK-5.3: User Dashboard Page

Target Files: app/dashboard/page.tsx, components/dashboard/ProgressOverview.tsx

Prerequisites: TASK-5.1, TASK-2.1

Acceptance Criteria:

Protected route redirecting unauthenticated users to /login.

Displays summary statistics: Total Started, Completed, and In Progress.

Lists recent guides with direct links to resume reading.

### TASK-5.4: Test Suite & Security Validation

Target Files: __tests__/progress.test.ts, __tests__/tools.test.ts

Prerequisites: TASK-5.1, TASK-5.3

Acceptance Criteria:

Unit tests verifying Server Actions reject unauthenticated requests.

Supabase RLS security audit confirming users cannot write to foreign user_progress rows.





## Sprint 6: Admin CMS, Production Hardening & Launch

### TASK-6.1: Admin Role Verification & Guard

Target Files: lib/auth/admin.ts, app/admin/layout.tsx

Prerequisites: TASK-1.3, API_SPEC.md

Acceptance Criteria:

Helper assertAdmin() checking if authenticated user has ADMIN role.

Admin layout blocking non-admin users with 403 Forbidden.

### TASK-6.2: Admin Management Server Actions

Target Files: app/actions/admin/tools.ts, app/actions/admin/guides.ts

Prerequisites: TASK-6.1, API_SPEC.md

Acceptance Criteria:

Server Actions for createTool, updateTool, deleteTool.

Transactional upsertGuideWithSteps action updating guide and child steps safely.

### TASK-6.3: Admin Guide Authoring Interface

Target Files: app/admin/tools/new/page.tsx, components/admin/GuideEditorForm.tsx

Prerequisites: TASK-6.2

Acceptance Criteria:

Dynamic form for adding tool details and dynamic step inputs (Add/Remove Step).

Markdown preview for step content.

Validation ensuring step_number sequence is maintained without gaps.

### TASK-6.4: Production Build & Deployment Pipeline

Target Files: README.md, .github/workflows/ci.yml (optional), Vercel Configuration

Prerequisites: All previous tasks

Acceptance Criteria:

Zero TypeScript errors (npm run type-check).

Next.js production build succeeds (npm run build).

Environment variables configured in Vercel project settings.

Production preview deployment verified.