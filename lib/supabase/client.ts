import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import {SUPABASE_AUTH_STORAGE_KEY} from '@/lib/oweb/constants';
import {SUPABASE_ANON_KEY, SUPABASE_URL} from '@/lib/oweb/env';

let browserClient: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('supabase_not_configured');
  }
  if (typeof window === 'undefined') {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        storageKey: SUPABASE_AUTH_STORAGE_KEY,
      },
    });
  }
  if (!browserClient) {
    browserClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: SUPABASE_AUTH_STORAGE_KEY,
      },
    });
  }
  return browserClient;
}