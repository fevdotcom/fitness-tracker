import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { loginSchema } from '@/lib/validation';
import { authAPI } from '@/api/auth';

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      email: formData.get('email'),
      password: formData.get('password'),
    };

    const parsed = loginSchema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.errors[0]?.message || 'Invalid input');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await authAPI.login(parsed.data);
      localStorage.setItem('token', res.data.token);
      setAuth(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background dark:bg-slate-900">
      <div className="w-full max-w-md p-6">
        <div className="card mx-auto mb-6">
          <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">Sign In</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                required
                autoComplete="current-password"
              />
            </div>
            {error && (
              <div className="text-sm text-error bg-error/10 px-3 py-2 rounded-sm">{error}</div>
            )}
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="text-sm text-text-secondary text-center mt-4">
            Don't have an account?{' '}
            <a href="/register" className="text-primary hover:underline">Register</a>
          </p>
        </div>
      </div>
    </div>
  );
}
