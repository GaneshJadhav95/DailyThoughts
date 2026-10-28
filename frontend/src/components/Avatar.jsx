import { fileUrl } from '../utils/helpers.js';

export default function Avatar({ name = '', picture, size = 56, className = '' }) {
  const url = fileUrl(picture);
  const style = { width: size, height: size, fontSize: size * 0.42 };
  const base = `shrink-0 rounded-full border-2 border-line ${className}`;
  if (url) return <img className={`${base} object-cover`} style={style} src={url} alt={name} />;
  return (
    <span
      className={`${base} grid place-items-center bg-marker font-display font-extrabold text-navy`}
      style={style}
      aria-hidden="true"
    >
      {(name.trim()[0] || '?').toUpperCase()}
    </span>
  );
}
