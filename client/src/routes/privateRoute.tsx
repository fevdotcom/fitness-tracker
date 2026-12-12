import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

export function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user?.age || !user?.height || !user?.weight || !user?.primaryGoal) {
    return <Navigate to="/setup" replace />;
  }
  return children;
}
