'use server';

import { createClient } from '@/lib/supabase/server';
import { assertAdmin } from '@/lib/auth/admin';
import { revalidatePath } from 'next/cache';
import type { ActionResponse, UpsertGuideInput, Guide, GuideStep, AiTool, ToolDetailPayload } from '@/types';

export async function upsertGuideWithSteps(
  data: UpsertGuideInput
): Promise<ActionResponse<ToolDetailPayload>> {
  try {
    await assertAdmin();

    const { id: guideId, toolId, title, summary, difficultyLevel, estimatedTime, steps } = data;

    if (!toolId || !title) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_FAILED',
          message: 'Tool ID and Guide Title are required.',
        },
      };
    }

    const supabase = createClient();

    // 1. Verify tool exists
    const { data: tool, error: toolError } = await supabase
      .from('ai_tools')
      .select('*')
      .eq('id', toolId)
      .maybeSingle();

    if (toolError || !tool) {
      return {
        success: false,
        error: {
          code: 'TOOL_NOT_FOUND',
          message: 'Referenced AI tool was not found.',
        },
      };
    }

    // 2. Upsert Guide record
    let savedGuideId = guideId;
    let guideResult: Guide;

    if (savedGuideId) {
      const { data: updatedGuide, error: updateError } = await supabase
        .from('guides')
        .update({
          title,
          summary: summary || null,
          difficulty_level: difficultyLevel || null,
          estimated_time: estimatedTime || null,
        })
        .eq('id', savedGuideId)
        .select('*')
        .single();

      if (updateError) {
        return {
          success: false,
          error: { code: 'DB_MUTATION_ERROR', message: updateError.message },
        };
      }
      guideResult = updatedGuide as Guide;
    } else {
      const { data: insertedGuide, error: insertError } = await supabase
        .from('guides')
        .insert({
          tool_id: toolId,
          title,
          summary: summary || null,
          difficulty_level: difficultyLevel || null,
          estimated_time: estimatedTime || null,
        })
        .select('*')
        .single();

      if (insertError) {
        return {
          success: false,
          error: { code: 'DB_MUTATION_ERROR', message: insertError.message },
        };
      }
      guideResult = insertedGuide as Guide;
      savedGuideId = guideResult.id;
    }

    // 3. Sync Steps: Delete old steps that are no longer present, then upsert current steps
    await supabase.from('guide_steps').delete().eq('guide_id', savedGuideId);

    const stepsToInsert = steps.map((step, idx) => ({
      guide_id: savedGuideId!,
      step_number: step.stepNumber || idx + 1,
      title: step.title,
      content_markdown: step.contentMarkdown || null,
      code_snippet: step.codeSnippet || null,
    }));

    let savedSteps: GuideStep[] = [];
    if (stepsToInsert.length > 0) {
      const { data: insertedSteps, error: stepsError } = await supabase
        .from('guide_steps')
        .insert(stepsToInsert)
        .select('*')
        .order('step_number', { ascending: true });

      if (stepsError) {
        return {
          success: false,
          error: { code: 'DB_MUTATION_ERROR', message: stepsError.message },
        };
      }
      savedSteps = (insertedSteps as GuideStep[]) || [];
    }

    revalidatePath(`/tools/${tool.slug}`);
    revalidatePath(`/tools`);

    return {
      success: true,
      data: {
        tool: tool as AiTool,
        guide: {
          ...guideResult,
          steps: savedSteps,
        },
      },
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to save guide',
      },
    };
  }
}

export async function deleteGuide(id: string): Promise<ActionResponse<{ id: string }>> {
  try {
    await assertAdmin();

    const supabase = createClient();
    const { error } = await supabase.from('guides').delete().eq('id', id);

    if (error) {
      return {
        success: false,
        error: {
          code: 'DB_MUTATION_ERROR',
          message: error.message,
        },
      };
    }

    revalidatePath('/tools');
    return {
      success: true,
      data: { id },
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to delete guide',
      },
    };
  }
}
