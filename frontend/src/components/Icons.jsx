// Small inline SVG icon set (stroke icons that inherit the text colour).
const make = (paths) =>
  function Icon({ size = 20, className = '', ...rest }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...rest}
      >
        {paths}
      </svg>
    );
  };

export const SunIcon = make(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>
);
export const MoonIcon = make(<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />);
export const PinIcon = make(
  <>
    <path d="M12 17v5" />
    <path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z" />
  </>
);
export const TrashIcon = make(
  <>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M6 6l1 14h10l1-14" />
  </>
);
export const FlameIcon = make(
  <path d="M12 22c4 0 7-2.7 7-6.5 0-3-2-5-3.5-6.5-.4 1.6-1.3 2.6-2.5 3C13 8 11.5 5 9 2c0 3.5-4 5.8-4 10.5C5 19.3 8 22 12 22z" />
);
export const MenuIcon = make(<path d="M4 7h16M4 12h16M4 17h16" />);
export const CloseIcon = make(<path d="M6 6l12 12M18 6L6 18" />);
export const SearchIcon = make(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </>
);
export const PenIcon = make(
  <>
    <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z" />
    <path d="M14 7l3 3" />
  </>
);
export const UserIcon = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </>
);
export const RefreshIcon = make(
  <>
    <path d="M20 11a8 8 0 0 0-14.5-4L4 9" />
    <path d="M4 4v5h5" />
    <path d="M4 13a8 8 0 0 0 14.5 4L20 15" />
    <path d="M20 20v-5h-5" />
  </>
);

// Check mark that draws itself when `animate` is on
export function CheckIcon({ size = 20, className = '', animate = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={animate ? 1 : 0}
        className={animate ? 'animate-draw' : ''}
      />
    </svg>
  );
}

// Brand mark: a little spiral notebook
export function LogoMark({ size = 30, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="6" y="3" width="21" height="26" rx="4" fill="#FFDE59" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 11h10M12 16h10M12 21h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="6" cy="9" r="1.9" fill="currentColor" />
      <circle cx="6" cy="16" r="1.9" fill="currentColor" />
      <circle cx="6" cy="23" r="1.9" fill="currentColor" />
    </svg>
  );
}
