import { createClient } from '@/lib/supabase/server';
import type { User } from '@supabase/supabase-js';

export async function assertAdmin(): Promise<{ user: User }> {
  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('UNAUTHORIZED: You must be signed in.');
  }

  // Check profiles.role or app_metadata
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  const isRoleAdmin = profile?.role === 'ADMIN' || user.app_metadata?.role === 'ADMIN';

  if (!isRoleAdmin) {
    throw new Error('FORBIDDEN: Admin privileges required.');
  }

  return { user };
}
