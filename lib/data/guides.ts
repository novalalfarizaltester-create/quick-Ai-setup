import { createClient } from '@/lib/supabase/server';
import type { ActionResponse, ToolDetailPayload, AiTool, Guide, GuideStep } from '@/types';

export async function getToolBySlug(slug: string): Promise<ActionResponse<ToolDetailPayload>> {
  try {
    const supabase = createClient();

    // 1. Fetch tool by slug
    const { data: tool, error: toolError } = await supabase
      .from('ai_tools')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (toolError) {
      return {
        success: false,
        error: {
          code: 'DB_READ_ERROR',
          message: toolError.message,
          details: toolError,
        },
      };
    }

    if (!tool) {
      return {
        success: false,
        error: {
          code: 'TOOL_NOT_FOUND',
          message: `Tool with slug "${slug}" not found`,
        },
      };
    }

    // 2. Fetch guide for tool
    const { data: guide, error: guideError } = await supabase
      .from('guides')
      .select('*')
      .eq('tool_id', tool.id)
      .maybeSingle();

    if (guideError) {
      return {
        success: false,
        error: {
          code: 'DB_READ_ERROR',
          message: guideError.message,
          details: guideError,
        },
      };
    }

    if (!guide) {
      return {
        success: true,
        data: {
          tool: tool as AiTool,
          guide: null,
        },
      };
    }

    // 3. Fetch guide steps ordered by step_number ascending
    const { data: steps, error: stepsError } = await supabase
      .from('guide_steps')
      .select('*')
      .eq('guide_id', guide.id)
      .order('step_number', { ascending: true });

    if (stepsError) {
      return {
        success: false,
        error: {
          code: 'DB_READ_ERROR',
          message: stepsError.message,
          details: stepsError,
        },
      };
    }

    return {
      success: true,
      data: {
        tool: tool as AiTool,
        guide: {
          ...(guide as Guide),
          steps: (steps as GuideStep[]) || [],
        },
      },
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to fetch guide details',
        details: err,
      },
    };
  }
}
