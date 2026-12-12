import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';

export default function Profile() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Profile Settings</h1>
        <p className="text-text-secondary">Manage your account and preferences.</p>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-6">Personal Information</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Email</label>
              <input type="email" className="input" defaultValue="user@example.com" readOnly />
            </div>
            <div>
              <label className="label">Name</label>
              <Input label="Full Name" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Age</label>
              <Input label="Age" type="number" />
            </div>
            <div>
              <label className="label">Weight (kg)</label>
              <Input label="Weight" type="number" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Height (cm)</label>
              <Input label="Height" type="number" />
            </div>
            <div>
              <label className="label">Activity Level</label>
                <select className="input">
                  <option>Moderately Active</option>
                  <option>Sedentary</option>
                  <option>Lightly Active</option>
                  <option>Very Active</option>
                  <option>Extra Active</option>
                </select>
            </div>
          </div>
          <Button type="button" className="w-full">Save Changes</Button>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Appearance</h3>
        <div className="flex items-center justify-between p-3 rounded-md border border-border dark:border-slate-700 bg-surface dark:bg-slate-800">
          <span className="text-text-secondary">Dark Mode</span>
          <button className="p-2 rounded-md text-text-muted hover:text-text-primary">
            Toggle
          </button>
        </div>
      </Card>
    </div>
  );
}
