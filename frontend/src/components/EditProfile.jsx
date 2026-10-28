import { useEffect, useState } from 'react';
import Alert from './Alert.jsx';
import Avatar from './Avatar.jsx';
import { userApi } from '../api/endpoints.js';
import { PROFILE_PICTURE_FIELD } from '../config/constants.js';
import { getErrorMessage } from '../utils/helpers.js';

export default function EditProfile({ user, onSaved }) {
  const [form, setForm] = useState({ name: user.name || '', contact: user.contact || '' });
  const [picture, setPicture] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!picture) return undefined;
    const url = URL.createObjectURL(picture);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [picture]);

  const onPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      setError('Choose an image smaller than 2 MB.');
      e.target.value = '';
      return;
    }
    setError('');
    setPicture(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (form.name.trim().length < 2) return setError('Name must be at least 2 characters.');
    if (!/^\+?[0-9\s-]{7,15}$/.test(form.contact.trim())) return setError('Enter a valid contact number.');

    setSaving(true);
    try {
      const fields = { name: form.name.trim(), contact: form.contact.trim() };
      let payload = fields;
      if (picture) {
        payload = new FormData();
        Object.entries(fields).forEach(([k, v]) => payload.append(k, v));
        payload.append(PROFILE_PICTURE_FIELD, picture);
      }
      await userApi.updateProfile(payload);
      await onSaved();
      setPicture(null);
      setPreview(null);
      setSuccess('Profile updated.');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not update your profile.'));
    } finally {
      setSaving(false);
    }
  };

  const currentPicture = user.profile_picture ?? user.profilePicture ?? null;

  return (
    <form className="card mx-auto max-w-xl animate-pop" onSubmit={submit} noValidate>
      <h2 className="mb-5 text-2xl font-extrabold">Edit profile</h2>
      <Alert>{error}</Alert>
      <Alert type="success">{success}</Alert>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          {preview ? (
            <img className="h-[72px] w-[72px] shrink-0 animate-pop rounded-full border-2 border-line object-cover" src={preview} alt="New profile" />
          ) : (
            <Avatar name={user.name} picture={currentPicture} size={72} />
          )}
          <label className="block flex-1">
            <span className="label">Profile picture</span>
            <input className="input" type="file" accept="image/*" onChange={onPick} />
          </label>
        </div>

        <label className="block">
          <span className="label">Full name</span>
          <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </label>
        <label className="block">
          <span className="label">Contact number</span>
          <input className="input" type="tel" value={form.contact} onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))} />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input className="input" value={user.email || ''} disabled />
        </label>
      </div>

      <button className="btn mt-6" disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</button>
    </form>
  );
}
