import { createClient } from '@/lib/supabase/server';
import type { ActionResponse, UserProgressDashboardPayload, ProgressEnum } from '@/types';

export async function getUserProgressDashboard(): Promise<ActionResponse<UserProgressDashboardPayload>> {
  try {
    const supabase = createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User is not authenticated',
        },
      };
    }

    // Fetch user progress records
    const { data: progressRows, error: progressError } = await supabase
      .from('user_progress')
      .select('guide_id, status, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (progressError) {
      return {
        success: false,
        error: {
          code: 'DB_READ_ERROR',
          message: progressError.message,
        },
      };
    }

    const rows = progressRows || [];
    let completedCount = 0;
    let inProgressCount = 0;

    rows.forEach((r) => {
      if (r.status === 'COMPLETED') completedCount++;
      if (r.status === 'IN_PROGRESS') inProgressCount++;
    });

    // If there are progress rows, fetch the corresponding guides and tools
    const guideIds = rows.map((r) => r.guide_id);
    let recentGuides: UserProgressDashboardPayload['recentGuides'] = [];

    if (guideIds.length > 0) {
      const { data: guidesData } = await supabase
        .from('guides')
        .select('id, title, tool_id')
        .in('id', guideIds);

      const toolIds = guidesData?.map((g) => g.tool_id) || [];
      const { data: toolsData } = await supabase
        .from('ai_tools')
        .select('id, name, slug')
        .in('id', toolIds);

      const guideMap = new Map(guidesData?.map((g) => [g.id, g]));
      const toolMap = new Map(toolsData?.map((t) => [t.id, t]));

      recentGuides = rows
        .map((r) => {
          const guide = guideMap.get(r.guide_id);
          const tool = guide ? toolMap.get(guide.tool_id) : undefined;
          if (!guide || !tool) return null;

          return {
            guideId: r.guide_id,
            guideTitle: guide.title,
            toolName: tool.name,
            toolSlug: tool.slug,
            status: r.status as ProgressEnum,
            updatedAt: r.updated_at,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
    }

    return {
      success: true,
      data: {
        completedCount,
        inProgressCount,
        recentGuides,
      },
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to fetch dashboard data',
      },
    };
  }
}
