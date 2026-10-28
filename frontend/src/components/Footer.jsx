import { Link } from 'react-router-dom';
import { APP_NAME } from '../config/constants.js';
import { LogoMark } from './Icons.jsx';

const linkCls = 'font-semibold text-mute transition-colors hover:text-ink';

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-line bg-card/70">
      <div className="wrap flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark size={28} />
          <div>
            <p className="font-display font-extrabold leading-tight">{APP_NAME}</p>
            <p className="text-sm text-mute">Write your day. Plan your tasks.</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link className={linkCls} to="/">Home</Link>
          <Link className={linkCls} to="/login">Log in</Link>
          <Link className={linkCls} to="/register">Sign up</Link>
          <Link className={linkCls} to="/admin/login">Admin</Link>
        </nav>
        <p className="text-sm text-mute">© {new Date().getFullYear()} {APP_NAME}</p>
      </div>
    </footer>
  );
}
