import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Activity, Dumbbell, BarChart3, User } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/log', label: 'Log', icon: Activity },
  { path: '/diet', label: 'Diet', icon: Dumbbell },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 border-t border-border bg-background dark:bg-slate-900 flex items-center justify-around px-4 z-30">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className="flex flex-col items-center gap-1 p-2 text-xs transition-colors"
          >
            <Icon size={20} className={`
              ${isActive ? 'text-primary' : 'text-text-muted'}
            `} />
            <span className={`
              font-medium ${isActive ? 'text-primary' : 'text-text-muted'}
            `}>{item.label}</span>
          </Link>
        );
      })}
      <button
        onClick={handleLogout}
        className="flex flex-col items-center gap-1 p-2 text-xs text-error hover:text-error/80 transition-colors"
        aria-label="Sign Out"
      >
        <span className="text-[10px]">Sign Out</span>
      </button>
    </nav>
  );
}
