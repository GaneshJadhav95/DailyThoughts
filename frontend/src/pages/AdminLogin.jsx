import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import AuthShell from '../components/AuthShell.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import { EMAIL_RE } from '../config/constants.js';
import { getErrorMessage } from '../utils/helpers.js';

export default function AdminLogin() {
  const { token, login } = useAdminAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/admin" replace />;

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!EMAIL_RE.test(form.email.trim())) return setError('Enter a valid email address.');
    if (!form.password) return setError('Enter your password.');

    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Admin login failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell tone="admin" cover={{ heading: "The owner's desk.", text: 'Only the website owner can sign in here.' }}>
      <form className="card mx-auto max-w-lg" onSubmit={onSubmit} noValidate>
        <span className="inline-block rounded-md border-2 border-line bg-navy px-2 py-0.5 text-xs font-bold text-white">Admin</span>
        <h1 className="mt-3 text-4xl font-extrabold">Admin login</h1>
        <p className="mb-6 mt-2 text-mute">Only the website owner can sign in here.</p>

        <Alert>{error}</Alert>

        <div className="space-y-4">
          <label className="block">
            <span className="label">Email</span>
            <input className="input" name="email" type="email" autoComplete="username" value={form.email} onChange={onChange} placeholder="admin@example.com" />
          </label>
          <label className="block">
            <span className="label">Password</span>
            <input className="input" name="password" type="password" autoComplete="current-password" value={form.password} onChange={onChange} placeholder="Admin password" />
          </label>
        </div>

        <button className="btn btn-block mt-6" disabled={loading}>{loading ? 'Logging in...' : 'Log in as admin'}</button>
        <p className="mt-5 text-center text-sm text-mute">
          <Link className="font-bold text-ink underline decoration-marker decoration-4 underline-offset-2 hover:decoration-cobalt" to="/">Back to website</Link>
        </p>
      </form>
    </AuthShell>
  );
}
