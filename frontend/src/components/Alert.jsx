const STYLES = {
  error: 'bg-blush/50 dark:bg-danger/20 animate-shake',
  success: 'bg-mint/60 dark:bg-mint/20 animate-pop',
};

export default function Alert({ type = 'error', children }) {
  if (!children) return null;
  return (
    <div
      className={`mb-4 flex items-start gap-3 rounded-xl border-2 border-line px-4 py-3 text-sm font-semibold ${STYLES[type] || STYLES.error}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${type === 'error' ? 'bg-danger' : 'bg-emerald-600'}`} />
      <div>{children}</div>
    </div>
  );
}
