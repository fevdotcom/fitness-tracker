import { useState, useEffect } from 'react';
import { activityAPI } from '@/api/activity';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate, formatNumber } from '@/lib/utils';

type ActivityInput = {
  workoutType: string;
  workoutTypeCustom?: string;
  duration: number;
  intensity: 'low' | 'medium' | 'high';
  steps: number;
  caloriesBurned: number;
  restingHeartRate?: number;
  spo2?: number;
};

export default function LogActivity() {
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);

  const [form, setForm] = useState<ActivityInput>({
    workoutType: 'strength',
    workoutTypeCustom: '',
    duration: 30,
    intensity: 'medium',
    steps: 0,
    caloriesBurned: 0,
  });

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const res = await activityAPI.list();
      setActivities(res.data.activities || []);
    } catch (err) {
      console.error('Failed to load activities', err);
    }
  };

  const handleChange = (field: keyof ActivityInput, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'duration' || field === 'intensity' || field === 'workoutType') {
      calculatePreview();
    }
  };

  const calculatePreview = () => {
    const metTable: Record<string, { low: number; medium: number; high: number }> = {
      walking: { low: 2.8, medium: 3.5, high: 5.0 },
      running: { low: 7.0, medium: 9.8, high: 12.0 },
      cycling: { low: 4.0, medium: 7.5, high: 10.0 },
      weightlifting: { low: 3.0, medium: 5.0, high: 6.0 },
      yoga: { low: 2.5, medium: 3.0, high: 4.0 },
      hiit: { low: 8.0, medium: 10.0, high: 12.0 },
      other: { low: 3.0, medium: 4.0, high: 5.0 },
    };
    const entry = metTable[form.workoutType.toLowerCase()] || metTable.other;
    let met = entry.medium;
    const weight = 70;
    const durationHours = form.duration / 60;
    const intensityFactor = form.intensity === 'low' ? 0.9 : form.intensity === 'high' ? 1.1 : 1.0;
    setPreview(Math.round(met * weight * durationHours * intensityFactor));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await activityAPI.create(form);
      setActivities([res.data.activity, ...activities]);
      setForm({
        workoutType: 'strength',
        workoutTypeCustom: '',
        duration: 30,
        intensity: 'medium',
        steps: 0,
        caloriesBurned: 0,
      });
      setPreview(null);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to log activity');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Log Activity</h1>
        <p className="text-text-secondary">Log your daily workout and vitals.</p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Date</label>
                <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div>
                <label className="label">Workout Type</label>
                <select
                  value={form.workoutType}
                  onChange={(e) => handleChange('workoutType', e.target.value)}
                  className="input"
                >
                  <option value="strength">Strength</option>
                  <option value="cardio">Cardio</option>
                  <option value="hiit">HIIT</option>
                  <option value="yoga">Yoga</option>
                  <option value="walking">Walking</option>
                  <option value="sports">Sports</option>
                  <option value="rest">Rest</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {form.workoutType === 'other' && (
              <div>
                <label className="label">Custom Workout Type</label>
                <input
                  type="text"
                  value={form.workoutTypeCustom || ''}
                  onChange={(e) => handleChange('workoutTypeCustom', e.target.value)}
                  className="input"
                  placeholder="Enter workout type"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Duration (minutes)</label>
                <input
                  type="number"
                  value={form.duration}
                  onChange={(e) => handleChange('duration', parseInt(e.target.value) || 0)}
                  className="input"
                  min="0"
                  max="1440"
                />
              </div>
              <div>
                <label className="label">Intensity</label>
                <select
                  value={form.intensity}
                  onChange={(e) => handleChange('intensity', e.target.value as any)}
                  className="input"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Steps</label>
                <input
                  type="number"
                  value={form.steps}
                  onChange={(e) => handleChange('steps', parseInt(e.target.value) || 0)}
                  className="input"
                  min="0"
                  max="100000"
                />
              </div>
              <div>
                <label className="label">Calories Burned (kcal)</label>
                <input
                  type="number"
                  value={form.caloriesBurned}
                  onChange={(e) => handleChange('caloriesBurned', parseInt(e.target.value) || 0)}
                  className="input"
                  min="0"
                  max="10000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Resting Heart Rate (bpm)</label>
                <input
                  type="number"
                  value={form.restingHeartRate || ''}
                  onChange={(e) => handleChange('restingHeartRate', parseInt(e.target.value) || undefined)}
                  className="input"
                  min="30"
                  max="220"
                />
              </div>
              <div>
                <label className="label">SpO2 (%)</label>
                <input
                  type="number"
                  value={form.spo2 || ''}
                  onChange={(e) => handleChange('spo2', parseInt(e.target.value) || undefined)}
                  className="input"
                  min="70"
                  max="100"
                />
              </div>
            </div>

            {preview !== null && (
              <div className="p-3 rounded-md bg-surface-hover dark:bg-slate-700 border border-border dark:border-slate-700">
                <p className="text-sm font-medium text-text-primary">Estimated Calories Burned</p>
                <p className="text-xl font-bold text-text-primary">{formatNumber(preview)} kcal</p>
                <p className="text-xs text-text-muted">
                  Based on {form.workoutType}, {form.intensity} intensity, {form.duration} min
                </p>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-md bg-error/10 border border-error text-error text-sm">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? 'Saving...' : 'Save Activity'}
            </Button>
          </form>
        </Card>

        <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Recent Activities</h3>
        </div>
        {activities.length === 0 ? (
          <EmptyState
            title="No activities logged yet"
            description="Start by logging your first activity above."
            icon="📊"
          />
        ) : (
          <div className="space-y-3">
            {activities.slice(0, 5).map((act) => (
              <div key={act._id} className="flex items-center justify-between p-3 rounded-md border border-border dark:border-slate-700 bg-surface-hover dark:bg-slate-700">
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {act.workoutType} • {act.duration} min
                  </p>
                  <p className="text-xs text-text-secondary">
                    {formatDate(act.date)} • {act.steps.toLocaleString()} steps
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-text-primary">
                    {act.caloriesBurned} kcal
                  </p>
                  <p className="text-xs text-text-muted">{act.intensity}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
