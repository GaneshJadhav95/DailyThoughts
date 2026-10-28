import { useMemo, useState } from 'react';
import Alert from './Alert.jsx';
import Loader from './Loader.jsx';
import { CheckIcon, TrashIcon } from './Icons.jsx';
import { TASK_STATUSES } from '../config/constants.js';
import { formatDate, getErrorMessage, isOverdue } from '../utils/helpers.js';

// Full class names so Tailwind can see them
const STATUS_EDGE = {
  pending: 'border-l-sky',
  in_progress: 'border-l-marker',
  done: 'border-l-mint',
};

export default function TasksPanel({ tasks, loading, error, onAdd, onSetStatus, onRemove, onReload }) {
  const [form, setForm] = useState({ title: '', description: '', due_date: '' });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [actionError, setActionError] = useState('');
  const [filter, setFilter] = useState('all');

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.title.trim()) return setFormError('Give your task a title.');

    const payload = { title: form.title.trim() };
    if (form.description.trim()) payload.description = form.description.trim();
    if (form.due_date) payload.due_date = form.due_date;

    setSaving(true);
    try {
      await onAdd(payload);
      setForm({ title: '', description: '', due_date: '' });
    } catch (err) {
      setFormError(getErrorMessage(err, 'Could not save your task.'));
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

  const visible = useMemo(
    () => (filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)),
    [tasks, filter]
  );

  const counts = useMemo(() => {
    const c = { all: tasks.length };
    TASK_STATUSES.forEach((s) => {
      c[s.value] = tasks.filter((t) => t.status === s.value).length;
    });
    return c;
  }, [tasks]);

  const chips = [{ value: 'all', label: 'All' }, ...TASK_STATUSES];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
      <form className="card lg:sticky lg:top-24" onSubmit={submit}>
        <h2 className="mb-4 text-2xl font-extrabold">Add a task</h2>
        <Alert>{formError}</Alert>

        <div className="space-y-4">
          <label className="block">
            <span className="label">Task</span>
            <input
              className="input"
              value={form.title}
              maxLength={200}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="What do you need to do?"
            />
          </label>
          <label className="block">
            <span className="label">Notes <em className="font-normal not-italic text-mute">(optional)</em></span>
            <input
              className="input"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Any details"
            />
          </label>
          <label className="block">
            <span className="label">Due date <em className="font-normal not-italic text-mute">(optional)</em></span>
            <input
              className="input"
              type="date"
              value={form.due_date}
              onChange={(e) => setForm((f) => ({ ...f, due_date: e.target.value }))}
            />
          </label>
        </div>

        <button className="btn mt-6" disabled={saving}>{saving ? 'Saving...' : 'Add task'}</button>
      </form>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">
            Your tasks <span className="font-semibold text-mute">({tasks.length})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => {
              const active = filter === c.value;
              return (
                <button
                  key={c.value}
                  onClick={() => setFilter(c.value)}
                  aria-pressed={active}
                  className={`rounded-full border-2 border-line px-3.5 py-1 text-sm font-bold transition duration-150 hover:-translate-y-0.5 ${
                    active ? 'bg-ink text-paper' : 'bg-card hover:bg-marker hover:text-navy'
                  }`}
                >
                  {c.label} ({counts[c.value]})
                </button>
              );
            })}
          </div>
        </div>

        <Alert>{actionError}</Alert>
        {error && (
          <Alert>
            {error}{' '}
            <button className="font-bold underline" onClick={onReload}>Try again</button>
          </Alert>
        )}
        {loading && <Loader text="Loading your tasks..." />}

        {!loading && !error && tasks.length === 0 && (
          <div className="animate-pop rounded-2xl border-2 border-dashed border-line px-6 py-14 text-center">
            <CheckIcon size={36} className="mx-auto mb-3 animate-bob text-mute" />
            <p className="font-serif text-lg text-mute">No tasks yet. Add your first one on the left.</p>
          </div>
        )}
        {!loading && tasks.length > 0 && visible.length === 0 && (
          <p className="py-8 text-center text-mute">No tasks in this filter.</p>
        )}

        <div className="space-y-4">
          {visible.map((t, i) => {
            const overdue = isOverdue(t.dueDate, t.status);
            const done = t.status === 'done';
            return (
              <div
                key={t.id}
                style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
                className={`flex animate-pop flex-wrap items-center gap-4 rounded-xl border-2 border-l-8 border-line bg-card p-4 shadow-hard-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-hard ${STATUS_EDGE[t.status] || ''}`}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={done ? 'Mark as pending' : 'Mark as done'}
                  onClick={() => act(() => onSetStatus(t.id, done ? 'pending' : 'done'))}
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 border-line transition duration-200 hover:-rotate-6 hover:scale-110 ${
                    done ? 'bg-mint text-navy' : 'bg-paper'
                  }`}
                >
                  {done && <CheckIcon size={18} animate />}
                </button>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`inline bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_58%] bg-no-repeat text-lg font-bold leading-snug transition-[background-size,opacity] duration-500 ${
                      done ? 'bg-[length:100%_2px] opacity-60' : 'bg-[length:0%_2px]'
                    }`}
                  >
                    {t.title}
                  </h3>
                  {t.description && <p className="mt-0.5 text-sm text-mute">{t.description}</p>}
                  {t.dueDate && (
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-full border-2 border-line px-2.5 py-0.5 text-xs font-bold ${
                        overdue ? 'bg-blush text-navy' : 'bg-paper'
                      }`}
                    >
                      {overdue && <span className="h-2 w-2 animate-pulse rounded-full bg-danger" />}
                      {overdue ? 'Overdue · ' : 'Due '}
                      {formatDate(t.dueDate)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    className="input w-auto cursor-pointer py-1.5 text-sm"
                    value={t.status}
                    onChange={(e) => act(() => onSetStatus(t.id, e.target.value))}
                    aria-label="Task status"
                  >
                    {TASK_STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Delete this task?')) act(() => onRemove(t.id));
                    }}
                  >
                    <TrashIcon size={15} /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
