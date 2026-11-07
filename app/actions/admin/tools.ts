'use server';

import { createClient } from '@/lib/supabase/server';
import { assertAdmin } from '@/lib/auth/admin';
import { revalidatePath } from 'next/cache';
import type { ActionResponse, AiTool, CreateToolInput } from '@/types';

export async function createTool(
  data: CreateToolInput
): Promise<ActionResponse<AiTool>> {
  try {
    await assertAdmin();

    const { name, slug, description, category, status = 'STABLE', websiteUrl } = data;

    if (!name || !slug) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_FAILED',
          message: 'Tool name and slug are required.',
        },
      };
    }

    const supabase = createClient();

    const { data: created, error } = await supabase
      .from('ai_tools')
      .insert({
        name,
        slug,
        description: description || null,
        category: category || null,
        status,
        website_url: websiteUrl || null,
      })
      .select('*')
      .single();

    if (error) {
      if (error.code === '23505') {
        return {
          success: false,
          error: {
            code: 'SLUG_ALREADY_EXISTS',
            message: `A tool with slug "${slug}" already exists.`,
          },
        };
      }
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
      data: created as AiTool,
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to create tool',
      },
    };
  }
}

export async function updateTool(
  id: string,
  data: Partial<CreateToolInput>
): Promise<ActionResponse<AiTool>> {
  try {
    await assertAdmin();

    const supabase = createClient();
    const updatePayload: Record<string, unknown> = {};

    if (data.name !== undefined) updatePayload.name = data.name;
    if (data.slug !== undefined) updatePayload.slug = data.slug;
    if (data.description !== undefined) updatePayload.description = data.description;
    if (data.category !== undefined) updatePayload.category = data.category;
    if (data.status !== undefined) updatePayload.status = data.status;
    if (data.websiteUrl !== undefined) updatePayload.website_url = data.websiteUrl;

    const { data: updated, error } = await supabase
      .from('ai_tools')
      .update(updatePayload)
      .eq('id', id)
      .select('*')
      .single();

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
      data: updated as AiTool,
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: {
        code: 'UNEXPECTED_ERROR',
        message: err instanceof Error ? err.message : 'Failed to update tool',
      },
    };
  }
}

export async function deleteTool(id: string): Promise<ActionResponse<{ id: string }>> {
  try {
    await assertAdmin();

    const supabase = createClient();
    const { error } = await supabase.from('ai_tools').delete().eq('id', id);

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
        message: err instanceof Error ? err.message : 'Failed to delete tool',
      },
    };
  }
}
