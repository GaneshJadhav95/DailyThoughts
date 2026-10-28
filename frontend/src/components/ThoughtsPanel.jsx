import { useMemo, useState } from 'react';
import Alert from './Alert.jsx';
import Loader from './Loader.jsx';
import { PenIcon, PinIcon, SearchIcon, TrashIcon } from './Icons.jsx';
import { MOODS } from '../config/constants.js';
import { formatDate, getErrorMessage } from '../utils/helpers.js';

const moodOf = (value) => MOODS.find((m) => m.value === value);

// Full class names so Tailwind can see them
const MOOD_BG = { happy: 'bg-marker', neutral: 'bg-sky', sad: 'bg-lilac' };
const TILT = ['-rotate-1', 'rotate-[0.8deg]', 'rotate-0', '-rotate-[0.6deg]'];

export default function ThoughtsPanel({ thoughts, loading, error, onAdd, onTogglePin, onRemove, onReload }) {
  const [form, setForm] = useState({ title: '', content: '', mood: 'happy' });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [actionError, setActionError] = useState('');
  const [search, setSearch] = useState('');
  const [moodFilter, setMoodFilter] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.title.trim()) return setFormError('Give your thought a title.');
    if (!form.content.trim()) return setFormError('Write something first.');

    setSaving(true);
    try {
      await onAdd({ title: form.title.trim(), content: form.content.trim(), mood: form.mood });
      setForm({ title: '', content: '', mood: form.mood });
    } catch (err) {
      setFormError(getErrorMessage(err, 'Could not save your thought.'));
    } finally {
      setSaving(false);
    }
  };

  const act = async (fn) => {
    setActionError('');
    try {
      await fn();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return thoughts.filter((t) => {
      if (moodFilter && t.mood !== moodFilter) return false;
      if (!q) return true;
      return `${t.title ?? ''} ${t.content ?? ''}`.toLowerCase().includes(q);
    });
  }, [thoughts, search, moodFilter]);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
      {/* ---- writing page ---- */}
      <form className="card relative overflow-hidden pl-14 sm:pl-16 lg:sticky lg:top-24" onSubmit={submit}>
        <span className="spiral" aria-hidden="true" />
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-extrabold">
          <PenIcon /> Add a thought
        </h2>
        <Alert>{formError}</Alert>

        <div className="space-y-4">
          <label className="block">
            <span className="label">Title</span>
            <input
              className="input font-display text-lg font-bold"
              value={form.title}
              maxLength={200}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="What is this about?"
            />
          </label>
          <label className="block">
            <span className="label">Your thought</span>
            <textarea
              className="input ruled resize-y font-serif text-lg leading-8"
              rows={6}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              placeholder="Write freely. Nobody else will read this."
            />
          </label>

          <div>
            <span className="label">How are you feeling?</span>
            <div className="flex flex-wrap gap-3">
              {MOODS.map((m) => {
                const active = form.mood === m.value;
                return (
                  <button
                    type="button"
                    key={m.value}
                    onClick={() => setForm((f) => ({ ...f, mood: m.value }))}
                    aria-pressed={active}
                    className={`flex items-center gap-2 rounded-full border-2 border-line px-4 py-2 font-bold transition duration-200 hover:-translate-y-0.5 hover:rotate-2 ${
                      active ? `${MOOD_BG[m.value]} -rotate-2 scale-105 text-navy shadow-hard-sm` : 'bg-card text-ink'
                    }`}
                  >
                    <span className={`text-xl ${active ? 'animate-pop' : ''}`}>{m.emoji}</span>
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button className="btn mt-6" disabled={saving}>{saving ? 'Saving...' : 'Save thought'}</button>
      </form>

      {/* ---- the wall of notes ---- */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">
            Your thoughts <span className="font-semibold text-mute">({thoughts.length})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <SearchIcon size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
              <input
                className="input w-44 py-2 pl-9 text-sm focus:w-56"
                type="search"
                placeholder="Search thoughts"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="input w-auto cursor-pointer py-2 text-sm"
              value={moodFilter}
              onChange={(e) => setMoodFilter(e.target.value)}
              aria-label="Filter by mood"
            >
              <option value="">All moods</option>
              {MOODS.map((m) => (
                <option key={m.value} value={m.value}>{m.emoji} {m.label}</option>
              ))}
            </select>
          </div>
        </div>

        <Alert>{actionError}</Alert>
        {error && (
          <Alert>
            {error}{' '}
            <button className="font-bold underline" onClick={onReload}>Try again</button>
          </Alert>
        )}
        {loading && <Loader text="Loading your thoughts..." />}

        {!loading && !error && thoughts.length === 0 && (
          <div className="animate-pop rounded-2xl border-2 border-dashed border-line px-6 py-14 text-center">
            <PenIcon size={36} className="mx-auto mb-3 animate-bob text-mute" />
            <p className="font-serif text-lg text-mute">No thoughts yet. Write your first one on the left.</p>
          </div>
        )}
        {!loading && thoughts.length > 0 && visible.length === 0 && (
          <p className="py-8 text-center text-mute">No thoughts match your search.</p>
        )}

        <div className="columns-1 gap-5 sm:columns-2">
          {visible.map((t, i) => {
            const mood = moodOf(t.mood);
            return (
              <article
                key={t.id}
                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                className={`relative mb-5 animate-pop break-inside-avoid rounded-xl border-2 border-line p-5 pt-6 text-navy shadow-hard transition duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-hard-lg ${
                  MOOD_BG[t.mood] || 'bg-marker'
                } ${TILT[i % TILT.length]}`}
              >
                {t.pinned && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2" title="Pinned">
                    <PinIcon size={26} className="animate-wiggle fill-blush text-navy" />
                  </span>
                )}
                <div className="mb-3 flex items-start gap-3">
                  <span className="text-3xl leading-none" title={mood?.label}>{mood?.emoji ?? '📝'}</span>
                  <div className="min-w-0">
                    <h3 className="break-words text-lg font-extrabold leading-snug">{t.title}</h3>
                    <span className="text-sm font-semibold text-navy/65">{formatDate(t.createdAt)}</span>
                  </div>
                </div>
                <p className="mb-4 whitespace-pre-wrap break-words font-serif text-[1.05rem] leading-relaxed">{t.content}</p>
                <div className="flex gap-2">
                  <button className="btn btn-ghost btn-sm" onClick={() => act(() => onTogglePin(t))}>
                    <PinIcon size={15} /> {t.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Delete this thought? This cannot be undone.')) act(() => onRemove(t.id));
                    }}
                  >
                    <TrashIcon size={15} /> Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
