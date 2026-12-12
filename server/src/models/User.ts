import bcrypt from 'bcryptjs';
import { supabase } from '../config/db';
import { env } from '../config/env';

export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';
export type ActivityLevel =
  | 'sedentary'
  | 'lightly_active'
  | 'moderately_active'
  | 'very_active'
  | 'extra_active';
export type PrimaryGoal = 'fat_loss' | 'muscle_gain' | 'maintenance' | 'endurance';
export type DietaryPreference = 'vegetarian' | 'non_vegetarian' | 'both';

/** Row shape of the Postgres `users` table (snake_case columns). */
export type UserRow = {
  id: string;
  email: string;
  password: string;
  name: string | null;
  age: number | null;
  gender: Gender | null;
  height: number | null;
  weight: number | null;
  activity_level: ActivityLevel | null;
  primary_goal: PrimaryGoal | null;
  target_weight: number | null;
  target_date: string | null;
  dietary_preference: DietaryPreference;
  daily_step_goal: number;
  is_email_verified: boolean;
  verification_token: string | null;
  reset_password_token: string | null;
  reset_password_expires: string | null;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
};

export type UserInsert = {
  id?: string;
  email: string;
  password: string;
  name?: string | null;
  age?: number | null;
  gender?: Gender | null;
  height?: number | null;
  weight?: number | null;
  activity_level?: ActivityLevel | null;
  primary_goal?: PrimaryGoal | null;
  target_weight?: number | null;
  target_date?: string | null;
  dietary_preference?: DietaryPreference;
  daily_step_goal?: number;
  is_email_verified?: boolean;
  verification_token?: string | null;
  reset_password_token?: string | null;
  reset_password_expires?: string | null;
  last_login_at?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type UserUpdate = Partial<UserInsert>;

/** API-facing user shape (camelCase, no secrets) — matches the client contract. */
export type PublicUser = {
  _id: string;
  id: string;
  email: string;
  name: string | null;
  age: number | null;
  gender: Gender | null;
  height: number | null;
  weight: number | null;
  activityLevel: ActivityLevel | null;
  primaryGoal: PrimaryGoal | null;
  targetWeight: number | null;
  targetDate: string | null;
  dietaryPreference: DietaryPreference;
  dailyStepGoal: number;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

type DbError = Error & { code?: string };

function toDbError(error: { message: string; code?: string }): DbError {
  const err = new Error(error.message) as DbError;
  err.code = error.code;
  return err;
}

export async function hashPassword(plain: string): Promise<string> {
  const saltRounds = parseInt(env.BCRYPT_SALT_ROUNDS, 10) || 12;
  return bcrypt.hash(plain, saltRounds);
}

export async function comparePassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

/** Map a Postgres row to the camelCase shape the client expects. */
export function toPublicUser(row: UserRow): PublicUser {
  return {
    _id: row.id,
    id: row.id,
    email: row.email,
    name: row.name,
    age: row.age,
    gender: row.gender,
    height: row.height,
    weight: row.weight,
    activityLevel: row.activity_level,
    primaryGoal: row.primary_goal,
    targetWeight: row.target_weight,
    targetDate: row.target_date,
    dietaryPreference: row.dietary_preference,
    dailyStepGoal: row.daily_step_goal,
    isEmailVerified: row.is_email_verified,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Map a camelCase profile-update payload (client contract) to snake_case columns. */
export function profileUpdatesToRow(input: Record<string, unknown>): UserUpdate {
  const updates: UserUpdate = {};
  if ('name' in input) updates.name = (input.name as string | null) ?? null;
  if ('age' in input) updates.age = (input.age as number | null) ?? null;
  if ('gender' in input) updates.gender = (input.gender as Gender | null) ?? null;
  if ('height' in input) updates.height = (input.height as number | null) ?? null;
  if ('weight' in input) updates.weight = (input.weight as number | null) ?? null;
  if ('activityLevel' in input)
    updates.activity_level = (input.activityLevel as ActivityLevel | null) ?? null;
  if ('primaryGoal' in input)
    updates.primary_goal = (input.primaryGoal as PrimaryGoal | null) ?? null;
  if ('targetWeight' in input)
    updates.target_weight = (input.targetWeight as number | null) ?? null;
  if ('targetDate' in input)
    updates.target_date = (input.targetDate as string | null) ?? null;
  if ('dietaryPreference' in input)
    updates.dietary_preference = (input.dietaryPreference as DietaryPreference) ?? 'both';
  if ('dailyStepGoal' in input)
    updates.daily_step_goal = (input.dailyStepGoal as number) ?? 8000;
  updates.updated_at = new Date().toISOString();
  return updates;
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email.toLowerCase())
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

export async function findUserById(id: string): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

export async function findUserByVerificationToken(token: string): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('verification_token', token)
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

export async function findUserByResetToken(token: string): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('reset_password_token', token)
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}

export async function createUser(data: UserInsert): Promise<UserRow> {
  const { data: created, error } = await supabase
    .from('users')
    .insert(data)
    .select('*')
    .single();
  if (error) throw toDbError(error);
  return created;
}

export async function updateUser(id: string, updates: UserUpdate): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select('*')
    .maybeSingle();
  if (error) throw toDbError(error);
  return data;
}
