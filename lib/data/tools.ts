import { createClient } from '@/lib/supabase/server';
import type { ActionResponse, AiTool, GetToolsParams, GetToolsPayload } from '@/types';

export async function getTools(
  params: GetToolsParams = {}
): Promise<ActionResponse<GetToolsPayload>> {
  try {
    const supabase = createClient();
    const {
      search,
      category,
      status,
      page = 1,
      limit = 12,
    } = params;

    let query = supabase.from('ai_tools').select('*', { count: 'exact' });

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    if (category && category !== 'ALL') {
      query = query.eq('category', category);
    }

    if (status) {
      query = query.eq('status', status);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await query
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) {
      return {
        success: false,
        error: {
          code: 'DB_READ_ERROR',
          message: error.message,
          details: error,
        },
      };
    }

    return {
      success: true,
      data: {
        tools: (data as AiTool[]) || [],
        total: count || 0,
        page,
        limit,
      },
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to fetch AI tools',
        details: err,
      },
    };
  }
}
