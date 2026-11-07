export type StatusEnum = 'STABLE' | 'BETA';
export type ProgressEnum = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
export type UserRole = 'USER' | 'ADMIN';

export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  updated_at: string;
}

export interface AiTool {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string | null;
  status: StatusEnum;
  website_url: string | null;
  created_at: string;
}

export interface Guide {
  id: string;
  tool_id: string;
  title: string;
  summary: string | null;
  difficulty_level: string | null;
  estimated_time: number | null;
  created_at: string;
}

export interface GuideStep {
  id: string;
  guide_id: string;
  step_number: number;
  title: string;
  content_markdown: string | null;
  code_snippet: string | null;
}

export interface UserProgress {
  user_id: string;
  guide_id: string;
  status: ProgressEnum;
  completed_at: string | null;
  updated_at: string;
}

export type ActionResponse<T = unknown> = {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export interface GetToolsParams {
  search?: string;
  category?: string;
  status?: StatusEnum;
  page?: number;
  limit?: number;
}

export interface GetToolsPayload {
  tools: AiTool[];
  total: number;
  page: number;
  limit: number;
}

export interface ToolDetailPayload {
  tool: AiTool;
  guide: (Guide & { steps: GuideStep[] }) | null;
}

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

export interface UpdateProgressParams {
  guideId: string;
  status: ProgressEnum;
}

export interface UpdateProgressPayload {
  progress: UserProgress;
}

export interface CreateToolInput {
  name: string;
  slug: string;
  description?: string;
  category?: string;
  status?: StatusEnum;
  websiteUrl?: string;
}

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
