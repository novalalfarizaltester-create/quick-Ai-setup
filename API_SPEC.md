# API Specification: Quick-Setup AI Learning Platform

This document outlines the data access and mutation architecture using Next.js 14 App Router Server Components, Route Handlers, and Server Actions integrated with Supabase (@supabase/ssr).





## Architecture Overview & Response Standard

All mutations (Server Actions) and API responses adhere to a unified result type:



export type ActionResponse<T> = {



  success: boolean;



  data?: T;



  error?: {



    code: string;



    message: string;



    details?: unknown;



  };



};





## 1. Public Endpoints / Data Fetching

### 1.1 Get List of AI Tools

Type: Server Component Data Fetcher / Route Handler (GET /api/tools)

Handler / Function: getTools(params: GetToolsParams): Promise<ActionResponse<AiTool[]>>

Authentication: None (Public)

Input Parameters:



export interface GetToolsParams {



  search?: string;



  category?: string;



  status?: 'STABLE' | 'BETA';



  page?: number;



  limit?: number;



}



Return Payload:



export interface GetToolsPayload {



  tools: AiTool[];



  total: number;



  page: number;



  limit: number;



}



Error Scenarios:

INVALID_QUERY_PARAMS (400): Negative page index, invalid status string.

DB_READ_ERROR (500): Supabase connection failure or query timeout.





### 1.2 Get Single Tool with Guide & Steps

Type: Server Component Data Fetcher (lib/data/guides.ts)

Handler / Function: getToolBySlug(slug: string): Promise<ActionResponse<ToolDetailPayload>>

Authentication: None (Public)

Input Parameters:



export interface GetToolBySlugParams {



  slug: string;



}



Return Payload:



export interface ToolDetailPayload {



  tool: AiTool;



  guide: (Guide & { steps: GuideStep[] }) | null;



}



Error Scenarios:

TOOL_NOT_FOUND (404): No tool matching the provided slug.

DB_READ_ERROR (500): Database read operation failure.





## 2. Authenticated Endpoints / Server Actions

### 2.1 Fetch User Progress Dashboard

Type: Server Component Data Fetcher / Server Action

Handler / Function: getUserProgressDashboard(): Promise<ActionResponse<UserProgressDashboardPayload>>

Authentication: Required (auth.uid() != null)

Input Parameters: None (Extracted from session cookie via Supabase SSR context)

Return Payload:



export interface UserProgressDashboardPayload {



  completedCount: number;



  inProgressCount: number;



  recentGuides: {



    guideId: string;



    guideTitle: string;



    toolName: string;



    toolSlug: string;



    status: ProgressEnum;



    updatedAt: string;



  }[];



}



Error Scenarios:

UNAUTHORIZED (401): Session expired or missing authentication cookies.

PROFILE_NOT_FOUND (404): Auth user exists but profile record is missing.

DB_READ_ERROR (500): Database query failure.





### 2.2 Update User Guide Completion Status

Type: Server Action (app/actions/progress.ts)

Handler / Function: updateGuideProgress(params: UpdateProgressParams): Promise<ActionResponse<UserProgress>>

Authentication: Required (auth.uid() != null)

Input Parameters:



export interface UpdateProgressParams {



  guideId: string;



  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';



}



Return Payload:



export interface UpdateProgressPayload {



  progress: UserProgress;



}



Execution Logic:

Upserts record in user_progress matching (user_id, guide_id).

Sets completed_at to now() if status is COMPLETED, otherwise null.

Error Scenarios:

UNAUTHORIZED (401): Missing active session.

INVALID_GUIDE_ID (400): Guide ID does not exist or is invalid UUID.

RLS_VIOLATION (403): Attempting to mutate another user's progress.





## 3. Admin Endpoints / Server Actions

Note: All Admin actions verify that the executing user's role is ADMIN via claims or profiles.role before performing operations.

### 3.1 AI Tools CRUD Operations

Type: Server Actions (app/actions/admin/tools.ts)

#### Create Tool

Function: createTool(data: CreateToolInput): Promise<ActionResponse<AiTool>>

Input:



export interface CreateToolInput {



  name: string;



  slug: string;



  description?: string;



  category?: string;



  status?: 'STABLE' | 'BETA';



  websiteUrl?: string;



}



Return: ActionResponse<AiTool>

Errors: UNAUTHORIZED (401), FORBIDDEN (403), SLUG_ALREADY_EXISTS (409), VALIDATION_FAILED (400).

#### Update Tool

Function: updateTool(id: string, data: Partial<CreateToolInput>): Promise<ActionResponse<AiTool>>

Input: id: string, data: Partial<CreateToolInput>

Return: ActionResponse<AiTool>

Errors: UNAUTHORIZED (401), FORBIDDEN (403), TOOL_NOT_FOUND (404).

#### Delete Tool

Function: deleteTool(id: string): Promise<ActionResponse<{ id: string }>>

Input: { id: string }

Return: ActionResponse<{ id: string }>

Errors: UNAUTHORIZED (401), FORBIDDEN (403), TOOL_NOT_FOUND (404).





### 3.2 Guides & Steps CRUD Operations

Type: Server Actions (app/actions/admin/guides.ts)

#### Upsert Guide with Steps

Function: upsertGuideWithSteps(data: UpsertGuideInput): Promise<ActionResponse<GuideDetailPayload>>

Input:



export interface UpsertGuideStepInput {



  id?: string;



  stepNumber: number;



  title: string;



  contentMarkdown?: string;



  codeSnippet?: string;



}



export interface UpsertGuideInput {



  id?: string;



  toolId: string;



  title: string;



  summary?: string;



  difficultyLevel?: string;



  estimatedTime?: number;



  steps: UpsertGuideStepInput[];



}



Return: ActionResponse<GuideDetailPayload>

Execution Logic:

Uses a database transaction / RPC function to atomize Guide and Steps insert/update.

Cascades deletions of removed steps within the same transaction.

Errors:

UNAUTHORIZED (401): Missing user credentials.

FORBIDDEN (403): User lacks Admin role.

TOOL_NOT_FOUND (404): Invalid toolId.

TRANSACTION_FAILED (500): Failure during multi-table batch update.

#### Delete Guide

Function: deleteGuide(id: string): Promise<ActionResponse<{ id: string }>>

Input: { id: string }

Return: ActionResponse<{ id: string }>

Errors: UNAUTHORIZED (401), FORBIDDEN (403), GUIDE_NOT_FOUND (404).