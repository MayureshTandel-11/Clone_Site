import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, BookOpen } from 'lucide-react';
import api from '../../lib/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/admin/login', { email, password });
      localStorage.setItem('nijmr_admin_token', res.data.token);
      localStorage.setItem('nijmr_admin_user', JSON.stringify(res.data.admin));
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="card p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-amber-300">
          <BookOpen className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-center font-serif text-2xl font-bold text-navy">
          Editorial Admin Portal
        </h1>
        <p className="mt-1.5 text-center text-xs text-slate-500">
          Sign in with your NIJMR editor credentials to manage submissions and issues.
        </p>

        {error && (
          <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nijmr.org"
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="input-field"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
            <Lock className="h-4 w-4" />
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 rounded-lg bg-ivory p-3 text-center text-[11px] text-slate-500">
          Default seeded account: <strong className="text-navy">admin@nijmr.org</strong> /{' '}
          <strong className="text-navy">Admin@123</strong>
        </div>
      </div>
    </div>
  );
}
