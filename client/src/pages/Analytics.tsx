import { Card } from '@/components/common/Card';
import { EmptyState } from '@/components/common/EmptyState';

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-secondary">View your progress trends over time.</p>
      </div>

      <div className="flex gap-2">
        <button className="px-4 py-2 rounded-md border border-border bg-surface text-text-primary hover:bg-surface-hover transition-colors">
          Daily
        </button>
        <button className="px-4 py-2 rounded-md border border-border bg-surface text-text-primary hover:bg-surface-hover transition-colors">
          Weekly
        </button>
        <button className="px-4 py-2 rounded-md border border-primary bg-primary/10 text-primary">
          Monthly
        </button>
      </div>

      <Card className="p-6">
        <EmptyState
          title="No analytics data yet"
          description="Log activities to see trends and progress."
          icon="📈"
        />
      </Card>
    </div>
  );
}
