import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, X, LayoutDashboard, Activity, Dumbbell, BarChart3, User, LogOut } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/log', label: 'Log Activity', icon: Activity },
  { path: '/diet', label: 'Diet & Macros', icon: Dumbbell },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
];

interface SidebarProps {
  onLogout: () => void;
}

export default function Sidebar({ onLogout }: SidebarProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-border dark:bg-slate-800 dark:border-slate-700 transition-transform duration-300 md:relative md:translate-x-0">
      <div className="flex items-center justify-between h-16 px-4">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white text-xs font-bold">
            FT
          </div>
          <span className="font-bold text-text-primary hidden sm:block">FitTrack</span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-text-muted hover:text-text-primary"
          aria-label="Toggle sidebar"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary border-l-2 border-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover dark:hover:bg-slate-700'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border dark:border-slate-700">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-error hover:bg-error/10 transition-colors"
        >
          <LogOut size={16} /> <span>Sign Out</span>
        </button>
        <button
          onClick={() => {
            const store = useThemeStore.getState();
            store.toggleTheme();
          }}
          className="mt-3 flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
        >
          {useThemeStore.getState().darkMode ? (
            <span>Light Mode</span>
          ) : (
            <span>Dark Mode</span>
          )}
        </button>
      </div>
    </aside>
  );
}