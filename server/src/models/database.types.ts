import type { UserRow, UserInsert, UserUpdate } from './User';
import type { ActivityLogRow, ActivityLogInsert, ActivityLogUpdate } from './ActivityLog';
import type {
  DailyRecommendationRow,
  DailyRecommendationInsert,
  DailyRecommendationUpdate,
} from './DailyRecommendation';

/**
 * Supabase Database generic (PostgreSQL `public` schema).
 *
 * Column names are snake_case, matching the live tables in Supabase.
 * See `server/supabase/schema.sql` for the DDL that creates them.
 */
export type Database = {
  public: {
    Tables: {
      users: {
        Row: UserRow;
        Insert: UserInsert;
        Update: UserUpdate;
        Relationships: [];
      };
      activity_logs: {
        Row: ActivityLogRow;
        Insert: ActivityLogInsert;
        Update: ActivityLogUpdate;
        Relationships: [];
      };
      daily_recommendations: {
        Row: DailyRecommendationRow;
        Insert: DailyRecommendationInsert;
        Update: DailyRecommendationUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
