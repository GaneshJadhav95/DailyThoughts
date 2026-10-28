// Shared layout for login / sign up / admin login:
// a notebook "cover" on the left, the form on a white page on the right.
export default function AuthShell({ cover, tone = 'user', children }) {
  const admin = tone === 'admin';
  return (
    <div className="wrap grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[5fr_6fr] lg:gap-14">
      <aside
        className={`relative hidden min-h-[22rem] overflow-hidden rounded-3xl border-2 border-line p-10 pl-20 shadow-hard-lg transition duration-500 hover:rotate-0 lg:block ${
          admin ? 'bg-navy text-white' : 'bg-marker text-navy'
        } -rotate-2 animate-rise`}
      >
        <span className="spiral" aria-hidden="true" />
        <span className="tape -top-1 right-10 rotate-6" aria-hidden="true" />
        <h2 className="mt-8 text-5xl font-extrabold leading-[1.05]">{cover.heading}</h2>
        <p className={`mt-5 max-w-xs font-serif text-lg ${admin ? 'text-white/80' : 'text-navy/80'}`}>{cover.text}</p>
      </aside>

      <div className="animate-rise [animation-delay:120ms]">{children}</div>
    </div>
  );
}
