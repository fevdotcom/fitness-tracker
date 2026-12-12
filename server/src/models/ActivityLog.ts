import { supabase } from '../config/db';

export type WorkoutType =
  | 'strength'
  | 'cardio'
  | 'hiit'
  | 'yoga'
  | 'walking'
  | 'sports'
  | 'rest'
  | 'other';
export type Intensity = 'low' | 'medium' | 'high';

/** Row shape of the Postgres `activity_logs` table (snake_case columns). */
export type ActivityLogRow = {
  id: string;
  user_id: string;
  date: string;
  workout_type: string;
  workout_type_custom: string | null;
  duration: number;
  intensity: Intensity;
  steps: number;
  calories_burned: number;
  resting_heart_rate: number | null;
  spo2: number | null;
  created_at: string;
  updated_at: string;
};

export type ActivityLogInsert = {
  id?: string;
  user_id: string;
  date: string;
  workout_type: string;
  workout_type_custom?: string | null;
  duration: number;
  intensity: Intensity;
  steps?: number;
  calories_burned?: number;
  resting_heart_rate?: number | null;
  spo2?: number | null;
  created_at?: string;
  updated_at?: string;
};

export type ActivityLogUpdate = Partial<ActivityLogInsert>;

/** API-facing activity shape (camelCase) — matches the client contract. */
export type PublicActivityLog = {
  _id: string;
  id: string;
  user: string;
  date: string;
  workoutType: string;
  workoutTypeCustom: string | null;
  duration: number;
  intensity: Intensity;
  steps: number;
  caloriesBurned: number;
  restingHeartRate: number | null;
  spo2: number | null;
  createdAt: string;
  updatedAt: string;
};

type DbError = Error & { code?: string };

function toDbError(error: { message: string; code?: string }): DbError {
  const err = new Error(error.message) as DbError;
  err.code = error.code;
  return err;
}

export function toPublicActivityLog(row: ActivityLogRow): PublicActivityLog {
  return {
    _id: row.id,
    id: row.id,
    user: row.user_id,
    date: row.date,
    workoutType: row.workout_type,
    workoutTypeCustom: row.workout_type_custom,
    duration: row.duration,
    intensity: row.intensity,
    steps: row.steps,
    caloriesBurned: row.calories_burned,
    restingHeartRate: row.resting_heart_rate,
    spo2: row.spo2,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Map a camelCase activity payload (client contract) to snake_case columns. */
export function activityToRow(
  userId: string,
  input: Record<string, unknown>
): ActivityLogInsert {
  return {
    user_id: userId,
    date: (input.date as string | undefined) ?? new Date().toISOString().split('T')[0],
    workout_type: input.workoutType as string,
    workout_type_custom: (input.workoutTypeCustom as string | null) ?? null,
    duration: input.duration as number,
    intensity: input.intensity as Intensity,
    steps: (input.steps as number | undefined) ?? 0,
    calories_burned: (input.caloriesBurned as number | undefined) ?? 0,
    resting_heart_rate: (input.restingHeartRate as number | null | undefined) ?? null,
    spo2: (input.spo2 as number | null | undefined) ?? null,
  };
}

export async function listActivityLogs(
  userId: string,
  startDate?: string,
  endDate?: string
): Promise<ActivityLogRow[]> {
  let query = supabase
    .from('activity_logs')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });
  if (startDate) query = query.gte('date', startDate);
  if (endDate) query = query.lte('date', endDate);
  const { data, error } = await query;
  if (error) throw toDbError(error);
  return data ?? [];
}

export async function findActivityLogByDate(
  userId: string,
  date: string
): Promise<ActivityLogRow | null> {
  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('user_id', userId)
    .eq('date', date)
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

/** One entry per user per date — upsert on the (user_id, date) unique constraint. */
export async function upsertActivityLog(
  userId: string,
  input: Record<string, unknown>
): Promise<ActivityLogRow> {
  const row = activityToRow(userId, input);
  const { data, error } = await supabase
    .from('activity_logs')
    .upsert(row, { onConflict: 'user_id,date' })
    .select('*')
    .single();
  if (error) throw toDbError(error);
  return data;
}

export async function deleteActivityLogByDate(
  userId: string,
  date: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from('activity_logs')
    .delete()
    .eq('user_id', userId)
    .eq('date', date)
    .select('id');
  if (error) throw toDbError(error);
  return (data?.length ?? 0) > 0;
}
