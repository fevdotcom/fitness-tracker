import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useActivityStore } from '@/store/activityStore';
import { activityAPI } from '@/api/activity';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { Skeleton } from '@/components/common/Skeleton';
import { Button } from '@/components/common/Button';
import WeeklyActivityChart from '@/components/charts/WeeklyActivityChart';

interface KPIStat {
  label: string;
  value: string | number;
  trend?: string;
  trendType?: 'positive' | 'negative' | 'neutral';
}

const KPI_STATS: KPIStat[] = [
  { label: 'Steps', value: '8,242', trend: '8,000 goal', trendType: 'positive' },
  { label: 'Calories Burned', value: '420 kcal', trend: '+12% vs yesterday', trendType: 'positive' },
  { label: 'Active Mins', value: '45 / 60', trend: '75% complete', trendType: 'neutral' },
  { label: 'Heart Rate', value: '72 bpm', trend: 'SpO2: 98%', trendType: 'neutral' },
];

export default function Dashboard() {
  const { user } = useAuthStore();
  const { activities, setActivities } = useActivityStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const res = await activityAPI.list();
      setActivities(res.data.activities || []);
    } catch (err) {
      console.error('Failed to load activities', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_STATS.map((stat) => (
            <Skeleton key={stat.label} width="100%" height="120px" />
          ))}
        </div>
        <Skeleton width="60%" height="80px" className="mb-4" />
        <Skeleton width="100%" height="400px" className="mt-4" />
      </div>
    );
  }

  const hasData = activities.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">
            {user?.name ? `Welcome back, {user.name}` : 'Welcome back'}
          </p>
        </div>
        <Button onClick={() => window.location.assign('/log')}>
          + Log Activity
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_STATS.map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-text-secondary uppercase tracking-wider">{stat.label}</p>
                <p className="text-metric text-text-primary">{stat.value}</p>
                {stat.trend && (
                  <Badge
                    variant={stat.trendType === 'positive' ? 'success' : stat.trendType === 'negative' ? 'error' : 'secondary'}
                    className="mt-2"
                  >
                    {stat.trend}
                  </Badge>
                )}
              </div>
              <div className="w-10 h-10 rounded-lg bg-surface-hover dark:bg-slate-700 flex items-center justify-center text-text-muted">
                {stat.label === 'Steps' ? '👟' : stat.label === 'Calories Burned' ? '🔥' : stat.label === 'Active Mins' ? '⏱️' : '❤️'}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recommendation Banners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-4 border-l-4 border-primary">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Next-Day Workout</h3>
          <p className="text-lg font-bold text-text-primary mb-2">Active Recovery — 30 min Walk</p>
          <p className="text-xs text-text-secondary mb-4">
            Rationale: Elevated resting heart rate detected. Prioritize recovery.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Accept</Button>
            <Button variant="ghost" size="sm">Dismiss</Button>
          </div>
        </Card>
        <Card className="p-4 border-l-4 border-secondary">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Today's Diet Target</h3>
          <p className="text-lg font-bold text-text-primary mb-2">
            2,100 kcal • P: 140g C: 210g F: 70g
          </p>
          <Button variant="outline" size="sm">View Meal Plan</Button>
        </Card>
      </div>

      {/* Weekly Activity Chart */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Weekly Activity</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Week</Button>
            <Button variant="ghost" size="sm">Month</Button>
          </div>
        </div>
        {hasData ? (
          <WeeklyActivityChart data={activities} />
        ) : (
          <EmptyState
            title="No activity data yet"
            description="Log your first activity to see your weekly progress chart."
            action={
              <Button onClick={() => window.location.assign('/log')}>
                Log Your First Activity
              </Button>
            }
          />
        )}
      </Card>

      {/* Quick Actions */}
      <Card className="p-4">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Button variant="outline" className="w-full" onClick={() => window.location.assign('/log')}>
            Log Activity
          </Button>
          <Button variant="outline" className="w-full" onClick={() => window.location.assign('/diet')}>
            View Diet
          </Button>
          <Button variant="outline" className="w-full" onClick={() => window.location.assign('/analytics')}>
            View Analytics
          </Button>
        </div>
      </Card>
    </div>
  );
}
