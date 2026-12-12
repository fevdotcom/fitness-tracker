import { Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

export default function Landing() {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background dark:bg-slate-900">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Fitness Tracker</h1>
        <p className="text-text-secondary mb-6">Welcome back, {user.name || user.email}</p>
        <button
          onClick={() => window.location.assign('/dashboard')}
          className="btn-primary"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
