import { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

interface Activity {
  date: string;
  steps: number;
  caloriesBurned: number;
}

interface WeeklyActivityChartProps {
  data: Activity[];
}

export default function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  const [view, setView] = useState<'steps' | 'calories'>('steps');

  const chartData = data.slice(0, 7).reverse().map((d) => ({
    ...d,
    name: new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' }),
  }));

  return (
    <div className="h-64">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setView('steps')}
          className={`px-3 py-1 rounded-md text-sm transition-colors ${
            view === 'steps'
              ? 'bg-primary text-white'
              : 'bg-surface-hover dark:bg-slate-700 text-text-secondary'
          }`}
        >
          Steps
        </button>
        <button
          onClick={() => setView('calories')}
          className={`px-3 py-1 rounded-md text-sm transition-colors ${
            view === 'calories'
              ? 'bg-primary text-white'
              : 'bg-surface-hover dark:bg-slate-700 text-text-secondary'
          }`}
        >
          Calories
        </button>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        {view === 'steps' ? (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="steps" fill="#06B6D4" radius={[4, 4, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="caloriesBurned" stroke="#06B6D4" strokeWidth={2} dot={false} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
