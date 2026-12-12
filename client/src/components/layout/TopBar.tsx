import { Bell, Sun, Moon, Settings as SettingsIcon } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function TopBar({ darkMode, toggleTheme }: { darkMode: boolean; toggleTheme: () => void }) {
  const { user } = useAuthStore();

  return (
    <header className="h-16 border-b border-border bg-background/85 dark:bg-slate-900/85 backdrop-blur supports-[backdrop-blur]:bg-background/60 dark:supports-[backdrop-blur]:bg-slate-900/60 sticky top-0 z-20 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-text-primary">
          {new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'},{user?.name ? ` ${user.name}` : ''}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors" aria-label="Settings">
          <SettingsIcon size={18} />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold border border-primary/30">
          {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
        </div>
      </div>
    </header>
  );
}
