'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { ActionResponse, ProgressEnum, UserProgress, UpdateProgressParams } from '@/types';

export async function updateGuideProgress(
  params: UpdateProgressParams
): Promise<ActionResponse<UserProgress>> {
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
          message: 'You must be signed in to track guide progress.',
        },
      };
    }

    const { guideId, status } = params;

    if (!guideId) {
      return {
        success: false,
        error: {
          code: 'INVALID_GUIDE_ID',
          message: 'Guide ID is required.',
        },
      };
    }

    const completedAt = status === 'COMPLETED' ? new Date().toISOString() : null;

    const { data, error } = await supabase
      .from('user_progress')
      .upsert(
        {
          user_id: user.id,
          guide_id: guideId,
          status,
          completed_at: completedAt,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,guide_id' }
      )
      .select('*')
      .single();

    if (error) {
      return {
        success: false,
        error: {
          code: 'DB_MUTATION_ERROR',
          message: error.message,
          details: error,
        },
      };
    }

    revalidatePath(`/dashboard`);
    revalidatePath(`/tools`);

    return {
      success: true,
      data: data as UserProgress,
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to update progress',
        details: err,
      },
    };
  }
}
