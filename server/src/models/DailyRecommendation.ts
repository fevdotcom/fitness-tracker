import { supabase } from '../config/db';

export type RecommendationCategory =
  | 'progressive_overload'
  | 'active_recovery'
  | 'cardio_boost'
  | 'maintenance';

/** Row shape of the Postgres `daily_recommendations` table (snake_case columns). */
export type DailyRecommendationRow = {
  id: string;
  user_id: string;
  date: string;
  category: RecommendationCategory;
  suggested_workout_type: string;
  target_duration: number;
  target_intensity: 'low' | 'medium' | 'high';
  step_target: number | null;
  rationale: string;
  is_accepted: boolean;
  is_dismissed: boolean;
  is_overridden: boolean;
  created_at: string;
};

export type DailyRecommendationInsert = {
  id?: string;
  user_id: string;
  date: string;
  category: RecommendationCategory;
  suggested_workout_type: string;
  target_duration: number;
  target_intensity: 'low' | 'medium' | 'high';
  step_target?: number | null;
  rationale: string;
  is_accepted?: boolean;
  is_dismissed?: boolean;
  is_overridden?: boolean;
  created_at?: string;
};

export type DailyRecommendationUpdate = Partial<DailyRecommendationInsert>;

/** API-facing recommendation shape (camelCase) — matches the client contract. */
export type PublicDailyRecommendation = {
  _id: string;
  id: string;
  user: string;
  date: string;
  category: RecommendationCategory;
  suggestedWorkoutType: string;
  targetDuration: number;
  targetIntensity: 'low' | 'medium' | 'high';
  stepTarget: number | null;
  rationale: string;
  isAccepted: boolean;
  isDismissed: boolean;
  isOverridden: boolean;
  createdAt: string;
};

type DbError = Error & { code?: string };

function toDbError(error: { message: string; code?: string }): DbError {
  const err = new Error(error.message) as DbError;
  err.code = error.code;
  return err;
}

export function toPublicRecommendation(
  row: DailyRecommendationRow
): PublicDailyRecommendation {
  return {
    _id: row.id,
    id: row.id,
    user: row.user_id,
    date: row.date,
    category: row.category,
    suggestedWorkoutType: row.suggested_workout_type,
    targetDuration: row.target_duration,
    targetIntensity: row.target_intensity,
    stepTarget: row.step_target,
    rationale: row.rationale,
    isAccepted: row.is_accepted,
    isDismissed: row.is_dismissed,
    isOverridden: row.is_overridden,
    createdAt: row.created_at,
  };
}

export async function findRecommendationByDate(
  userId: string,
  date: string
): Promise<DailyRecommendationRow | null> {
  const { data, error } = await supabase
    .from('daily_recommendations')
    .select('*')
    .eq('user_id', userId)
    .eq('date', date)
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

/** One recommendation per user per date — upsert on the (user_id, date) unique constraint. */
export async function upsertRecommendation(
  data: DailyRecommendationInsert
): Promise<DailyRecommendationRow> {
  const { data: row, error } = await supabase
    .from('daily_recommendations')
    .upsert(data, { onConflict: 'user_id,date' })
    .select('*')
    .single();
  if (error) throw toDbError(error);
  return row;
}

export async function updateRecommendationResponse(
  id: string,
  userId: string,
  updates: DailyRecommendationUpdate
): Promise<DailyRecommendationRow | null> {
  const { data, error } = await supabase
    .from('daily_recommendations')
    .update(updates)
    .eq('id', id)
    .eq('user_id', userId)
    .select('*')
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}
