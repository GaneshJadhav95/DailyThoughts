export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 font-semibold text-mute" role="status">
      <span className="flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-3 w-3 animate-bounce rounded-full border-2 border-line bg-marker"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
      <span>{text}</span>
    </div>
  );
}
