import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '@/store/profileStore';
import { profileAPI } from '@/api/profile';
import { profileSchema, type ProfileInput } from '@/lib/validation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export default function ProfileSetup() {
  const navigate = useNavigate();
  const { setProfile } = useProfileStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      age: 25,
      gender: 'male',
      height: 175,
      weight: 70,
      activityLevel: 'moderately_active',
      primaryGoal: 'maintenance',
      dietaryPreference: 'both',
    },
  });

  useEffect(() => {
    setLoading(false);
  }, []);

  const onSubmit = async (data: ProfileInput) => {
    setLoading(true);
    setError('');
    try {
      const res: any = await profileAPI.update(data);
      setProfile(res.data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Profile setup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background dark:bg-slate-900">
      <div className="w-full max-w-md p-6">
        <div className="card mx-auto">
          <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Profile Setup</h2>
          <p className="text-sm text-text-secondary text-center mb-6">
            Complete your profile to get personalized recommendations.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Age</label>
                <input type="number" {...register('age')} className="input" required />
                {errors.age && <span className="text-xs text-error">{errors.age.message}</span>}
              </div>
              <div>
                <label className="label">Gender</label>
                <select {...register('gender')} className="input">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Height (cm)</label>
                <input type="number" {...register('height')} className="input" required />
                {errors.height && <span className="text-xs text-error">{errors.height.message}</span>}
              </div>
              <div>
                <label className="label">Weight (kg)</label>
                <input type="number" {...register('weight')} className="input" required />
                {errors.weight && <span className="text-xs text-error">{errors.weight.message}</span>}
              </div>
            </div>
            <div>
              <label className="label">Activity Level</label>
              <select {...register('activityLevel')} className="input">
                <option value="sedentary">Sedentary</option>
                <option value="lightly_active">Lightly Active</option>
                <option value="moderately_active">Moderately Active</option>
                <option value="very_active">Very Active</option>
                <option value="extra_active">Extra Active</option>
              </select>
            </div>
            <div>
              <label className="label">Primary Goal</label>
              <select {...register('primaryGoal')} className="input">
                <option value="fat_loss">Fat Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="maintenance">Maintenance</option>
                <option value="endurance">Endurance</option>
              </select>
            </div>
            <div>
              <label className="label">Dietary Preference</label>
              <select {...register('dietaryPreference')} className="input">
                <option value="both">Both</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="non_vegetarian">Non-Vegetarian</option>
              </select>
            </div>
            {error && (
              <div className="text-sm text-error bg-error/10 px-3 py-2 rounded-sm">{error}</div>
            )}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Saving...' : 'Complete Setup'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
