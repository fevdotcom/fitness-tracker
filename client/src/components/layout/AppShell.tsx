import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';

export default function AppShell() {
  const { logout } = useAuthStore();
  const { darkMode, toggleTheme } = useThemeStore();

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar onLogout={logout} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar darkMode={darkMode} toggleTheme={toggleTheme} />
        <main className="flex-1 overflow-y-auto bg-background dark:bg-slate-900 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
