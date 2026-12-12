export interface User {
  _id: string;
  email: string;
  name?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  height?: number;
  weight?: number;
  activityLevel?: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
  primaryGoal?: 'fat_loss' | 'muscle_gain' | 'maintenance' | 'endurance';
  targetWeight?: number;
  targetDate?: string;
  dietaryPreference?: 'vegetarian' | 'non_vegetarian' | 'both';
  dailyStepGoal?: number;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  _id: string;
  user: string;
  date: string;
  workoutType: string;
  workoutTypeCustom?: string;
  duration: number;
  intensity: 'low' | 'medium' | 'high';
  steps: number;
  caloriesBurned: number;
  restingHeartRate?: number;
  spo2?: number;
  createdAt: string;
  updatedAt: string;
}

export interface DailyRecommendation {
  _id: string;
  user: string;
  date: string;
  category: 'progressive_overload' | 'active_recovery' | 'cardio_boost' | 'maintenance';
  suggestedWorkoutType: string;
  targetDuration: number;
  targetIntensity: 'low' | 'medium' | 'high';
  stepTarget?: number;
  rationale: string;
  isAccepted?: boolean;
  isDismissed?: boolean;
  isOverridden?: boolean;
  createdAt: string;
}

export interface DietTargets {
  bmr: number;
  tdee: number;
  calorieTarget: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface MealSuggestion {
  name: string;
  cuisine: string;
  dietaryTag: 'vegetarian' | 'non_vegetarian';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTime: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}
