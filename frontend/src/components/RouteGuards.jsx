import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import Loader from './Loader.jsx';

// Only logged-in users
export function UserRoute({ children }) {
  const { token, user, profileError, reloadProfile, logout } = useAuth();

  if (!token) return <Navigate to="/login" replace />;

  if (!user) {
    if (profileError) {
      return (
        <div className="wrap max-w-xl py-16">
          <div className="card animate-pop text-center">
            <h2 className="text-2xl font-extrabold">Couldn't load your profile</h2>
            <p className="mt-2 text-mute">{profileError}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button className="btn" onClick={reloadProfile}>Try again</button>
              <button className="btn btn-ghost" onClick={logout}>Log out</button>
            </div>
          </div>
        </div>
      );
    }
    return <Loader text="Loading your profile..." />;
  }
  return children;
}

// Login / signup pages are hidden when already logged in
export function GuestOnly({ children }) {
  const { token } = useAuth();
  return token ? <Navigate to="/profile" replace /> : children;
}

// Only logged-in admins
export function AdminRoute({ children }) {
  const { token } = useAdminAuth();
  return token ? children : <Navigate to="/admin/login" replace />;
}
