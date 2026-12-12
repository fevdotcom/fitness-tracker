import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { env } from './env';
import { logger } from '../utils/logger';
import type { Database } from '../models/database.types';

/**
 * Supabase (PostgreSQL) client.
 *
 * Uses the service-role key on the server only. This bypasses Row Level
 * Security, so authorization is enforced by our own JWT middleware and
 * per-query `user_id` filters — never expose this key to the client.
 */
export const supabase: SupabaseClient<Database> = createClient<Database>(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

/**
 * Lightweight connectivity check run at boot. Supabase is accessed over
 * HTTPS (PostgREST), so there is no socket to open up-front — we probe the
 * `users` table and only log a warning if it fails, so the API can still
 * start (e.g. during `tsc` checks or when pointed at a fresh project).
 */
export const verifySupabaseConnection = async (): Promise<void> => {
  const { error } = await supabase.from('users').select('id', { count: 'exact', head: true });
  if (error) {
    logger.warn(
      `Supabase probe failed (${error.code ?? 'unknown'}): ${error.message}. ` +
        'Check SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY and that the schema in server/supabase/schema.sql has been applied.'
    );
  } else {
    logger.info('Supabase (PostgreSQL) connection OK');
  }
};
