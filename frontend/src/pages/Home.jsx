import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_NAME, MOODS } from '../config/constants.js';
import { CheckIcon, FlameIcon, MoonIcon, PinIcon, SunIcon } from '../components/Icons.jsx';
import useTheme from '../hooks/useTheme.js';
import { prefersReducedMotion } from '../utils/helpers.js';

const STEPS = [
  { n: '1', title: 'Create an account', text: 'Sign up with your name, email and a password. It takes less than a minute.' },
  { n: '2', title: 'Log in to your profile', text: 'After login you land on your own profile page, ready to use.' },
  { n: '3', title: 'Add your thoughts', text: 'Write a thought, pick a mood, add tasks and come back every day.' },
];
const STEP_TILT = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]'];

const DEMO_TITLE = 'Shipped the API';
const DEMO_BODY = "It finally worked on the third try. Walked home slowly and felt proud of how far I've come.";
const DEMO_TASKS = ['Buy groceries', 'Call the bank', 'Read 20 pages'];

const strike = (done) =>
  `bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_58%] bg-no-repeat transition-[background-size,opacity] duration-500 ${
    done ? 'bg-[length:100%_2px] opacity-60' : 'bg-[length:0%_2px]'
  }`;

/* ------------------------------------------------------------------ */
/* Hero: a notebook page that writes itself, ticks its own tasks and   */
/* stamps a streak. This is the one orchestrated moment on the page.   */
/* ------------------------------------------------------------------ */
function NotebookDemo() {
  const total = DEMO_TITLE.length + DEMO_BODY.length;
  const [reduced] = useState(prefersReducedMotion);
  const [typed, setTyped] = useState(reduced ? total : 0);
  const [ticked, setTicked] = useState(reduced ? 2 : 0);
  const [stamped, setStamped] = useState(reduced);

  useEffect(() => {
    if (reduced) return undefined;
    const timers = [];
    let typer;
    const begin = setTimeout(() => {
      let i = 0;
      typer = setInterval(() => {
        i += 1;
        setTyped(i);
        if (i >= total) {
          clearInterval(typer);
          timers.push(
            setTimeout(() => setTicked(1), 600),
            setTimeout(() => setTicked(2), 1300),
            setTimeout(() => setStamped(true), 2100)
          );
        }
      }, 30);
    }, 500);
    return () => {
      clearTimeout(begin);
      clearInterval(typer);
      timers.forEach(clearTimeout);
    };
  }, [reduced, total]);

  const typing = typed < total;
  const caret = <span className="ml-0.5 inline-block h-[1.05em] w-0.5 translate-y-[0.15em] animate-blink bg-current" />;
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="relative rotate-1 rounded-2xl border-2 border-line bg-card py-8 pl-14 pr-6 shadow-hard-lg transition-transform duration-500 hover:rotate-0">
      <span className="spiral" aria-hidden="true" />
      <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />

      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-mute">{today}</span>
        <div className="flex gap-1.5">
          {MOODS.map((m) => (
            <span
              key={m.value}
              className={`grid h-8 w-8 place-items-center rounded-full border-2 border-line text-base ${
                m.value === 'happy' ? 'scale-110 bg-marker shadow-hard-sm' : 'bg-paper'
              }`}
            >
              {m.emoji}
            </span>
          ))}
        </div>
      </div>

      <h3 className="min-h-[1.9rem] text-2xl font-extrabold">
        {DEMO_TITLE.slice(0, typed)}
        {typed <= DEMO_TITLE.length && typing && caret}
      </h3>
      <p className="ruled mt-2 min-h-[6.5rem] font-serif text-lg leading-8 [background-position:0_0]">
        {DEMO_BODY.slice(0, Math.max(0, typed - DEMO_TITLE.length))}
        {typed > DEMO_TITLE.length && typing && caret}
      </p>

      <ul className="mt-5 space-y-2.5">
        {DEMO_TASKS.map((t, i) => {
          const done = i < ticked;
          return (
            <li key={t} className="flex items-center gap-3 font-semibold">
              <span
                className={`grid h-6 w-6 place-items-center rounded-md border-2 border-line transition-colors duration-300 ${
                  done ? 'bg-mint text-navy' : 'bg-paper'
                }`}
              >
                {done && <CheckIcon size={15} animate />}
              </span>
              <span className={strike(done)}>{t}</span>
            </li>
          );
        })}
      </ul>

      {stamped && (
        <div className="absolute -bottom-4 right-4 flex animate-stamp items-center gap-1.5 rounded-lg border-[3px] border-dashed border-cobalt bg-card px-3 py-1.5 font-display text-lg font-extrabold text-cobalt">
          <FlameIcon size={20} /> 5 day streak
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feature tiles (a few of them are small working demos)               */
/* ------------------------------------------------------------------ */
function Tile({ className = '', children }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border-2 border-line p-6 shadow-hard transition duration-200 hover:-translate-y-1 hover:shadow-hard-lg sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

function MoodTile() {
  const [mood, setMood] = useState('happy');
  const current = MOODS.find((m) => m.value === mood);
  return (
    <Tile className="bg-marker text-navy md:col-span-4">
      <h3 className="text-2xl font-extrabold">Daily thoughts</h3>
      <p className="mt-2 max-w-md font-serif text-lg text-navy/80">
        Write what is on your mind with a title, the full story and your mood for the day.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="flex gap-3">
          {MOODS.map((m) => {
            const active = mood === m.value;
            return (
              <button
                key={m.value}
                type="button"
                onClick={() => setMood(m.value)}
                aria-pressed={active}
                aria-label={m.label}
                className={`grid h-14 w-14 place-items-center rounded-full border-2 border-navy text-2xl transition duration-200 hover:-translate-y-1 hover:rotate-6 ${
                  active ? '-rotate-6 scale-110 bg-white shadow-[3px_3px_0_0_#111B2E]' : 'bg-marker'
                }`}
              >
                {m.emoji}
              </button>
            );
          })}
        </div>
        <p key={mood} className="animate-pop font-serif text-xl italic">Today felt {current.label.toLowerCase()}.</p>
      </div>
    </Tile>
  );
}

function PinTile() {
  return (
    <Tile className="bg-card md:col-span-2">
      <h3 className="text-2xl font-extrabold">Pin what matters</h3>
      <p className="mt-2 font-serif text-lg text-mute">Pin your favorite thoughts so they always stay at the top of your list.</p>
      <div className="relative mt-7 rotate-3 rounded-lg border-2 border-line bg-sky p-4 pt-5 text-navy shadow-hard-sm transition-transform duration-300 group-hover:rotate-0">
        <PinIcon size={26} className="absolute -top-3.5 left-1/2 -translate-x-1/2 fill-blush group-hover:animate-wiggle" />
        <p className="font-extrabold">Finished the API</p>
        <p className="font-serif text-sm text-navy/75">Proud of how far I have come.</p>
      </div>
    </Tile>
  );
}

function TodoTile() {
  const [done, setDone] = useState({ 0: true });
  const toggle = (i) => setDone((d) => ({ ...d, [i]: !d[i] }));
  return (
    <Tile className="bg-card md:col-span-3">
      <h3 className="text-2xl font-extrabold">Simple to-do list</h3>
      <p className="mt-2 font-serif text-lg text-mute">
        Add tasks with a due date, move them from pending to done, and see what is overdue.
      </p>
      <ul className="mt-5 space-y-2">
        {DEMO_TASKS.map((t, i) => (
          <li key={t}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={!!done[i]}
              className="flex w-full items-center gap-3 rounded-xl border-2 border-line bg-paper px-3 py-2 text-left font-semibold transition duration-150 hover:-translate-y-0.5 hover:bg-marker/50 hover:shadow-hard-sm"
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-line transition-colors duration-200 ${
                  done[i] ? 'bg-mint text-navy' : 'bg-card'
                }`}
              >
                {done[i] && <CheckIcon size={15} animate />}
              </span>
              <span className={strike(!!done[i])}>{t}</span>
            </button>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function StreakTile() {
  return (
    <Tile className="bg-blush text-navy md:col-span-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-extrabold">Writing streak</h3>
          <p className="mt-2 font-serif text-lg text-navy/80">See how many days in a row you wrote. Small habit, big difference.</p>
        </div>
        <div className="flex shrink-0 items-center gap-1 font-display text-5xl font-extrabold leading-none">
          5<FlameIcon size={34} className="group-hover:animate-wiggle" />
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
          <span
            key={d}
            style={{ transitionDelay: `${d * 60}ms` }}
            className={`h-9 flex-1 rounded-md border-2 border-navy transition-all duration-300 ${
              d < 5 ? 'bg-navy' : 'bg-white/50 group-hover:-translate-y-1 group-hover:bg-navy'
            }`}
          />
        ))}
      </div>
    </Tile>
  );
}

function ProfileTile() {
  const people = [
    ['A', 'bg-marker'],
    ['S', 'bg-mint'],
    ['R', 'bg-lilac'],
  ];
  return (
    <Tile className="bg-sky text-navy md:col-span-2">
      <h3 className="text-2xl font-extrabold">Your own profile</h3>
      <p className="mt-2 font-serif text-lg text-navy/80">Sign up once, add a profile photo and keep your details up to date.</p>
      <div className="mt-6 flex">
        {people.map(([letter, bg], i) => (
          <span
            key={letter}
            className={`grid h-14 w-14 place-items-center rounded-full border-2 border-navy font-display text-xl font-extrabold transition-[margin] duration-300 ${bg} ${
              i > 0 ? '-ml-4 group-hover:ml-1' : ''
            }`}
          >
            {letter}
          </span>
        ))}
      </div>
    </Tile>
  );
}

function ThemeTile() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <Tile className="bg-navy text-white md:col-span-4">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-extrabold">Light and dark mode</h3>
          <p className="mt-2 max-w-sm font-serif text-lg text-white/75">Comfortable to read in the morning and late at night. Try it.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={dark}
          aria-label="Toggle dark mode"
          onClick={toggle}
          className="relative h-12 w-24 shrink-0 rounded-full border-2 border-white/80 bg-white/10 transition-colors hover:bg-white/20"
        >
          <span
            className={`absolute left-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-marker text-navy transition-transform duration-300 ease-out ${
              dark ? 'translate-x-12' : ''
            }`}
          >
            {dark ? <MoonIcon size={18} /> : <SunIcon size={18} />}
          </span>
        </button>
      </div>
    </Tile>
  );
}

const ADMIN_ROWS = [
  ['Aarav Patil', 'aarav@mail.com', 'bg-sky'],
  ['Sneha Kulkarni', 'sneha@mail.com', 'bg-mint'],
  ['Rohan Deshmukh', 'rohan@mail.com', 'bg-lilac'],
];

export default function Home() {
  const { hash } = useLocation();

  // Scroll to a section when the URL has #about, #features etc.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <>
      {/* HERO */}
      <section className="wrap grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28 lg:pt-20">
        <div>
          <h1 className="text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            A diary and a to-do list that share one page.
          </h1>
          <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-mute">
            {APP_NAME} is a calm, simple web app where you keep a daily thought diary and a to-do list together. Sign up,
            log in, and start writing in under a minute.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/register" className="btn px-7 py-3 text-lg">Create free account</Link>
            <Link to="/login" className="btn btn-ghost px-7 py-3 text-lg">Log in</Link>
          </div>
          <p className="mt-5 text-sm font-semibold text-mute">Free to join. Your thoughts are tied to your own account.</p>
        </div>

        <div className="relative mx-auto w-full max-w-md pb-4 lg:max-w-none" aria-hidden="true">
          <div className="absolute inset-0 translate-x-5 translate-y-5 rotate-[5deg] rounded-2xl border-2 border-line bg-sky" />
          <div className="absolute inset-0 -translate-x-2 translate-y-3 -rotate-[4deg] rounded-2xl border-2 border-line bg-blush" />
          <NotebookDemo />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="wrap pb-20 lg:pb-28">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">About {APP_NAME}</h2>
          <p className="mt-5 font-serif text-2xl leading-relaxed">
            Most diary apps are too heavy and most to-do apps are too cold. {APP_NAME} keeps both simple: a quiet place to
            write what you feel, and a short list of what you need to do. There are two parts to the website: the{' '}
            <strong className="bg-[linear-gradient(rgb(var(--hl)),rgb(var(--hl)))] bg-[length:100%_40%] bg-[position:0_90%] bg-no-repeat font-semibold">user site</strong>{' '}
            where you write, and a small{' '}
            <strong className="bg-[linear-gradient(rgb(var(--hl)),rgb(var(--hl)))] bg-[length:100%_40%] bg-[position:0_90%] bg-no-repeat font-semibold">admin panel</strong>{' '}
            that the website owner uses to see who has joined.
          </p>
        </div>
      </section>

      {/* STEPS (a real sequence, so the numbers are earned) */}
      <section id="users" className="border-y-2 border-line bg-card py-20">
        <div className="wrap">
          <h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl">Your own space in three steps</h2>
          <div className="relative mt-16">
            <div className="absolute left-10 right-10 top-0 z-0 hidden border-t-2 border-dashed border-line/50 md:block" aria-hidden="true" />
            <ol className="relative z-10 grid gap-12 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`group relative rounded-2xl border-2 border-line bg-paper p-6 pt-11 shadow-hard transition duration-200 hover:-translate-y-1 hover:rotate-0 hover:shadow-hard-lg ${STEP_TILT[i]}`}
                >
                  <span className="absolute -top-6 left-6 grid h-12 w-12 place-items-center rounded-full border-2 border-line bg-marker font-display text-xl font-extrabold text-navy transition-transform duration-500 group-hover:rotate-[360deg]">
                    {s.n}
                  </span>
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 font-serif text-lg text-mute">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="wrap py-20 lg:py-28">
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">Everything you need, nothing you don't</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-6">
          <MoodTile />
          <PinTile />
          <TodoTile />
          <StreakTile />
          <ProfileTile />
          <ThemeTile />
        </div>
      </section>

      {/* ADMIN PANEL */}
      <section id="admin" className="border-y-2 border-line bg-card py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Built-in admin panel</h2>
            <p className="mt-4 max-w-lg font-serif text-lg text-mute">
              The website owner has a separate admin login. After signing in, the admin sees a dashboard with the total
              number of registered users and a searchable list of accounts with name, email and contact details.
            </p>
            <ul className="mt-6 space-y-3 font-semibold">
              {[
                'Separate admin login, not linked to normal user accounts',
                'Dashboard with the total number of users',
                'Searchable list of all registered users',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-line bg-mint text-navy">
                    <CheckIcon size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/admin/login" className="btn btn-ghost mt-8">Admin login</Link>
          </div>

          <div
            className="mx-auto w-full max-w-md rotate-2 rounded-2xl border-2 border-line bg-paper p-5 shadow-hard transition duration-300 hover:rotate-0 hover:shadow-hard-lg"
            aria-hidden="true"
          >
            <div className="mb-4 flex items-end justify-between rounded-xl border-2 border-line bg-marker p-4 text-navy">
              <span className="font-bold">Total users</span>
              <strong className="font-display text-4xl font-extrabold leading-none">128</strong>
            </div>
            {ADMIN_ROWS.map(([name, email, bg]) => (
              <div key={name} className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-marker/40">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-line text-sm font-extrabold text-navy ${bg}`}>
                  {name[0]}
                </span>
                <span className="font-bold">{name}</span>
                <em className="ml-auto hidden truncate text-sm not-italic text-mute sm:block">{email}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap py-20 lg:py-28">
        <div className="relative overflow-hidden rounded-3xl border-2 border-line bg-marker px-6 py-14 text-center text-navy shadow-hard-lg sm:px-12 sm:py-16">
          <span className="tape left-8 top-0 -rotate-12 bg-white/60" aria-hidden="true" />
          <span className="tape right-8 top-0 rotate-12 bg-white/60" aria-hidden="true" />
          <h2 className="mx-auto max-w-2xl text-4xl font-extrabold sm:text-5xl">Ready to start your first entry?</h2>
          <p className="mt-4 font-serif text-xl text-navy/80">Free to join. Your thoughts are tied to your own account.</p>
          <Link to="/register" className="btn mt-8 px-8 py-3 text-lg">Sign up now</Link>
        </div>
      </section>
    </>
  );
}
