import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import AuthShell from '../components/AuthShell.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { EMAIL_RE } from '../config/constants.js';
import { getErrorMessage } from '../utils/helpers.js';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!EMAIL_RE.test(form.email.trim())) return setError('Enter a valid email address.');
    if (!form.password) return setError('Enter your password.');

    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate('/profile', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Login failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell cover={{ heading: 'Page one is waiting.', text: 'Write freely. Nobody else will read this.' }}>
      <form className="card mx-auto max-w-lg" onSubmit={onSubmit} noValidate>
        <h1 className="text-4xl font-extrabold">Welcome back</h1>
        <p className="mb-6 mt-2 text-mute">Log in to open your profile and thoughts.</p>

        <Alert type="success">{location.state?.message}</Alert>
        <Alert>{error}</Alert>

        <div className="space-y-4">
          <label className="block">
            <span className="label">Email</span>
            <input className="input" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
          </label>
          <label className="block">
            <span className="label">Password</span>
            <input className="input" name="password" type="password" autoComplete="current-password" value={form.password} onChange={onChange} placeholder="Your password" />
          </label>
        </div>

        <button className="btn btn-block mt-6" disabled={loading}>{loading ? 'Logging in...' : 'Log in'}</button>
        <p className="mt-5 text-center text-sm text-mute">
          New here? <Link className="font-bold text-ink underline decoration-marker decoration-4 underline-offset-2 hover:decoration-cobalt" to="/register">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  );
}
