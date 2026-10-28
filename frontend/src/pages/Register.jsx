import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import AuthShell from '../components/AuthShell.jsx';
import { authApi } from '../api/endpoints.js';
import { EMAIL_RE, PROFILE_PICTURE_FIELD } from '../config/constants.js';
import { getErrorMessage } from '../utils/helpers.js';

const MAX_IMAGE_MB = 2;

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', contact: '', password: '', confirm: '' });
  const [picture, setPicture] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!picture) return undefined;
    const url = URL.createObjectURL(picture);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [picture]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPicture(null);
      setPreview(null);
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Profile picture must be an image file.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(`Profile picture must be smaller than ${MAX_IMAGE_MB} MB.`);
      e.target.value = '';
      return;
    }
    setError('');
    setPicture(file);
  };

  const validate = () => {
    if (form.name.trim().length < 2) return 'Name must be at least 2 characters.';
    if (!EMAIL_RE.test(form.email.trim())) return 'Enter a valid email address.';
    if (!/^\+?[0-9\s-]{7,15}$/.test(form.contact.trim())) return 'Enter a valid contact number (7-15 digits).';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    if (form.password !== form.confirm) return 'Passwords do not match.';
    return '';
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) return setError(problem);
    setError('');
    setLoading(true);

    const fields = {
      name: form.name.trim(),
      email: form.email.trim(),
      contact: form.contact.trim(),
      password: form.password,
    };

    try {
      let payload = fields;
      if (picture) {
        payload = new FormData();
        Object.entries(fields).forEach(([k, v]) => payload.append(k, v));
        payload.append(PROFILE_PICTURE_FIELD, picture);
      }
      await authApi.register(payload);
      navigate('/login', { state: { message: 'Account created. Please log in.' }, replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Sign up failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell cover={{ heading: 'Start your first entry.', text: 'Free forever. Start writing in a minute.' }}>
      <form className="card mx-auto max-w-xl" onSubmit={onSubmit} noValidate>
        <h1 className="text-4xl font-extrabold">Create your account</h1>
        <p className="mb-6 mt-2 text-mute">Free forever. Start writing in a minute.</p>

        <Alert>{error}</Alert>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label">Full name</span>
              <input className="input" name="name" autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="label">Contact number</span>
              <input className="input" name="contact" type="tel" autoComplete="tel" value={form.contact} onChange={onChange} placeholder="9876543210" />
            </label>
          </div>
          <label className="block">
            <span className="label">Email</span>
            <input className="input" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="label">Password</span>
              <input className="input" name="password" type="password" autoComplete="new-password" value={form.password} onChange={onChange} placeholder="At least 8 characters" />
            </label>
            <label className="block">
              <span className="label">Confirm password</span>
              <input className="input" name="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={onChange} placeholder="Repeat password" />
            </label>
          </div>

          <div>
            <span className="label">Profile picture <em className="font-normal not-italic text-mute">(optional)</em></span>
            <div className="flex items-center gap-3">
              {preview && (
                <img className="h-14 w-14 shrink-0 animate-pop rounded-full border-2 border-line object-cover" src={preview} alt="Preview" />
              )}
              <input className="input" type="file" accept="image/*" onChange={onPick} />
            </div>
          </div>
        </div>

        <button className="btn btn-block mt-6" disabled={loading}>{loading ? 'Creating account...' : 'Sign up'}</button>
        <p className="mt-5 text-center text-sm text-mute">
          Already have an account? <Link className="font-bold text-ink underline decoration-marker decoration-4 underline-offset-2 hover:decoration-cobalt" to="/login">Log in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
