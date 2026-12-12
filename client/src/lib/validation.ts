import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  name: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export const profileSchema = z.object({
  age: z
    .number({ required_error: 'Age is required' })
    .min(13, 'Age must be at least 13')
    .max(100, 'Age must be at most 100'),
  gender: z.enum(['male', 'female', 'other', 'prefer_not_to_say']),
  height: z
    .number({ required_error: 'Height is required' })
    .min(90, 'Height must be at least 90 cm')
    .max(250, 'Height must be at most 250 cm'),
  weight: z
    .number({ required_error: 'Weight is required' })
    .min(30, 'Weight must be at least 30 kg')
    .max(300, 'Weight must be at most 300 kg'),
  activityLevel: z.enum([
    'sedentary',
    'lightly_active',
    'moderately_active',
    'very_active',
    'extra_active',
  ]),
  primaryGoal: z.enum(['fat_loss', 'muscle_gain', 'maintenance', 'endurance']),
  targetWeight: z.number().optional(),
  targetDate: z.string().optional(),
  dietaryPreference: z.enum(['vegetarian', 'non_vegetarian', 'both']),
  dailyStepGoal: z.number().min(1000).max(50000).optional(),
});

export const activitySchema = z.object({
  date: z.string().datetime().optional(),
  workoutType: z.string().min(1, 'Workout type is required'),
  workoutTypeCustom: z.string().optional(),
  duration: z
    .number({ required_error: 'Duration is required' })
    .min(0, 'Duration must be non-negative')
    .max(1440, 'Duration must be at most 1440 minutes'),
  intensity: z.enum(['low', 'medium', 'high']),
  steps: z
    .number({ required_error: 'Steps is required' })
    .min(0, 'Steps must be non-negative')
    .max(100000, 'Steps must be at most 100,000'),
  caloriesBurned: z
    .number({ required_error: 'Calories burned is required' })
    .min(0, 'Calories must be non-negative')
    .max(10000, 'Calories must be at most 10,000'),
  restingHeartRate: z
    .number()
    .min(30, 'Heart rate must be at least 30 bpm')
    .max(220, 'Heart rate must be at most 220 bpm')
    .optional(),
  spo2: z
    .number()
    .min(70, 'SpO2 must be at least 70%')
    .max(100, 'SpO2 must be at most 100%')
    .optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type ActivityInput = z.infer<typeof activitySchema>;
