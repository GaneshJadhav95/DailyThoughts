import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import { APP_NAME } from '../config/constants.js';
import { CloseIcon, LogoMark, MenuIcon } from './Icons.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const linkCls = ({ isActive }) => `navlink ${isActive ? 'active' : ''}`;

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { token, user, logout } = useAuth();
  const { token: adminToken, admin, logout: adminLogout } = useAdminAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onUserLogout = () => {
    logout();
    navigate('/');
  };
  const onAdminLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const inAdminArea = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to={inAdminArea ? '/admin' : '/'} className="group flex items-center gap-2.5">
          <LogoMark className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
          <span className="font-display text-xl font-extrabold tracking-tight">{APP_NAME}</span>
          {inAdminArea && (
            <span className="rounded-md border-2 border-line bg-navy px-2 py-0.5 text-xs font-bold text-white">Admin</span>
          )}
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-card shadow-hard-sm transition duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full animate-slide-down flex-col gap-4 border-b-2 border-line bg-paper p-5 md:static md:flex md:animate-none md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {inAdminArea ? (
            adminToken ? (
              <>
                <NavLink to="/admin" end className={linkCls}>Dashboard</NavLink>
                <span className="text-sm font-semibold text-mute">{admin?.name || 'Admin'}</span>
                <button className="btn btn-ghost btn-sm" onClick={onAdminLogout}>Log out</button>
              </>
            ) : (
              <NavLink to="/" className={linkCls}>Back to site</NavLink>
            )
          ) : (
            <>
              <NavLink to="/" end className={linkCls}>Home</NavLink>
              {token ? (
                <>
                  <NavLink to="/profile" className={linkCls}>My profile</NavLink>
                  <span className="text-sm font-semibold text-mute">{user?.name}</span>
                  <button className="btn btn-ghost btn-sm" onClick={onUserLogout}>Log out</button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className={linkCls}>Log in</NavLink>
                  <Link to="/register" className="btn btn-sm">Sign up</Link>
                </>
              )}
            </>
          )}
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
