import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

export default function Diet() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Diet & Macros</h1>
        <p className="text-text-secondary">Track your nutrition and macro targets.</p>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-6">Macro Targets</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider">Protein</p>
            <p className="text-2xl font-bold text-text-primary">140g / 140g</p>
            <div className="w-full bg-surface-hover dark:bg-slate-700 rounded-full h-2 mt-2 overflow-hidden">
              <div className="h-full bg-primary rounded-full w-full" />
            </div>
            <p className="text-xs text-text-secondary text-right mt-1">100%</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider">Carbs</p>
            <p className="text-2xl font-bold text-text-primary">180g / 210g</p>
            <div className="w-full bg-surface-hover dark:bg-slate-700 rounded-full h-2 mt-2 overflow-hidden">
              <div className="h-full bg-secondary rounded-full w-[86%]" />
            </div>
            <p className="text-xs text-text-secondary text-right mt-1">86%</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider">Fats</p>
            <p className="text-2xl font-bold text-text-primary">60g / 70g</p>
            <div className="w-full bg-surface-hover dark:bg-slate-700 rounded-full h-2 mt-2 overflow-hidden">
              <div className="h-full bg-accent rounded-full w-[86%]" />
            </div>
            <p className="text-xs text-text-secondary text-right mt-1">86%</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-semibold text-text-primary">Calories</p>
          <p className="text-xl font-bold text-text-primary">1,850 / 2,100 kcal</p>
          <span className="text-xs font-semibold bg-success/10 text-success px-2 py-1 rounded">On Track</span>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Meals</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-md border border-border dark:border-slate-700 bg-surface dark:bg-slate-800">
            <p className="text-xs text-text-secondary">Breakfast</p>
            <p className="font-semibold text-text-primary">Poha (Veg)</p>
            <p className="text-xs text-text-secondary">320 kcal</p>
            <Button variant="outline" size="sm" className="w-full mt-3">+ Log</Button>
          </div>
          <div className="p-4 rounded-md border border-border dark:border-slate-700 bg-surface dark:bg-slate-800">
            <p className="text-xs text-text-secondary">Lunch</p>
            <p className="font-semibold text-text-primary">Rajma Curry (Veg)</p>
            <p className="text-xs text-text-secondary">480 kcal</p>
            <Button variant="outline" size="sm" className="w-full mt-3">+ Log</Button>
          </div>
          <div className="p-4 rounded-md border border-border dark:border-slate-700 bg-surface dark:bg-slate-800">
            <p className="text-xs text-text-secondary">Dinner</p>
            <p className="font-semibold text-text-primary">Grilled Chicken (Non-Veg)</p>
            <p className="text-xs text-text-secondary">550 kcal</p>
            <Button variant="outline" size="sm" className="w-full mt-3">+ Log</Button>
          </div>
          <div className="p-4 rounded-md border border-border dark:border-slate-700 bg-surface dark:bg-slate-800">
            <p className="text-xs text-text-secondary">Snacks</p>
            <p className="font-semibold text-text-primary">Fruit Salad (Veg)</p>
            <p className="text-xs text-text-secondary">120 kcal</p>
            <Button variant="outline" size="sm" className="w-full mt-3">+ Log</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
