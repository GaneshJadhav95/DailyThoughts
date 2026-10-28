import { useState } from 'react';
import Avatar from '../components/Avatar.jsx';
import CountUp from '../components/CountUp.jsx';
import ThoughtsPanel from '../components/ThoughtsPanel.jsx';
import TasksPanel from '../components/TasksPanel.jsx';
import EditProfile from '../components/EditProfile.jsx';
import { CheckIcon, FlameIcon, PenIcon, UserIcon } from '../components/Icons.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useThoughts from '../hooks/useThoughts.js';
import useTasks from '../hooks/useTasks.js';
import { calcStreak } from '../utils/helpers.js';

const TABS = [
  { id: 'thoughts', label: 'Thoughts', Icon: PenIcon },
  { id: 'tasks', label: 'Tasks', Icon: CheckIcon },
  { id: 'settings', label: 'Edit profile', Icon: UserIcon },
];

export default function Profile() {
  const { user, reloadProfile } = useAuth();
  const [tab, setTab] = useState('thoughts');
  const thoughts = useThoughts();
  const tasks = useTasks();

  const picture = user.profile_picture ?? user.profilePicture ?? null;
  const streak = calcStreak(thoughts.thoughts);
  const openTasks = tasks.tasks.filter((t) => t.status !== 'done').length;

  const stats = [
    { label: 'Thoughts', value: thoughts.thoughts.length, bg: 'bg-marker' },
    { label: 'Day streak', value: streak, bg: 'bg-blush', flame: true },
    { label: 'Open tasks', value: openTasks, bg: 'bg-sky' },
  ];

  return (
    <div className="wrap py-8 sm:py-10">
      {/* desk header */}
      <section className="card flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <Avatar name={user.name} picture={picture} size={84} className="transition-transform duration-300 hover:-rotate-6 hover:scale-105" />
          <div className="min-w-0">
            <h1 className="break-words text-3xl font-extrabold sm:text-4xl">Hi, {user.name}</h1>
            <p className="mt-1 break-words text-mute">
              {user.email}
              {user.contact ? ` · ${user.contact}` : ''}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{ animationDelay: `${i * 90}ms` }}
              className={`group animate-pop rounded-xl border-2 border-line px-4 py-3 text-navy shadow-hard-sm transition duration-200 hover:-translate-y-1 hover:rotate-1 hover:shadow-hard ${s.bg}`}
            >
              <div className="flex items-center gap-1.5 font-display text-3xl font-extrabold leading-none">
                <CountUp value={s.value} />
                {s.flame && <FlameIcon size={22} className="group-hover:animate-wiggle" />}
              </div>
              <div className="mt-1 text-xs font-bold">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* index tabs */}
      <div className="mt-8 flex gap-2 overflow-x-auto border-b-2 border-line" role="tablist">
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`-mb-0.5 flex shrink-0 items-center gap-2 rounded-t-xl border-2 border-b-0 px-4 py-2.5 font-bold transition duration-200 ${
                active
                  ? 'border-line bg-marker pb-3 text-navy'
                  : 'border-transparent text-mute hover:-translate-y-0.5 hover:border-line hover:bg-card hover:text-ink'
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          );
        })}
      </div>

      <div key={tab} className="animate-rise pt-8">
        {tab === 'thoughts' && (
          <ThoughtsPanel
            thoughts={thoughts.thoughts}
            loading={thoughts.loading}
            error={thoughts.error}
            onAdd={thoughts.add}
            onTogglePin={thoughts.togglePin}
            onRemove={thoughts.remove}
            onReload={thoughts.reload}
          />
        )}
        {tab === 'tasks' && (
          <TasksPanel
            tasks={tasks.tasks}
            loading={tasks.loading}
            error={tasks.error}
            onAdd={tasks.add}
            onSetStatus={tasks.setStatus}
            onRemove={tasks.remove}
            onReload={tasks.reload}
          />
        )}
        {tab === 'settings' && <EditProfile user={user} onSaved={reloadProfile} />}
      </div>
    </div>
  );
}
