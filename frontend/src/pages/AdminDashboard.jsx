import { useCallback, useEffect, useMemo, useState } from 'react';
import Alert from '../components/Alert.jsx';
import Avatar from '../components/Avatar.jsx';
import CountUp from '../components/CountUp.jsx';
import Loader from '../components/Loader.jsx';
import { RefreshIcon, SearchIcon } from '../components/Icons.jsx';
import { adminApi } from '../api/endpoints.js';
import { useAdminAuth } from '../context/AdminAuthContext.jsx';
import { formatDate, getErrorMessage } from '../utils/helpers.js';

const joinedAt = (u) => u.created_at ?? u.createdAt ?? null;
const picture = (u) => u.profile_picture ?? u.profilePicture ?? null;

export default function AdminDashboard() {
  const { admin } = useAdminAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dash, list] = await Promise.all([adminApi.getDashboard(), adminApi.getUsers()]);
      setStats(dash.data?.data ?? {});
      setUsers(list.data?.data?.users ?? []);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load dashboard data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.name, u.email, u.contact].some((v) => String(v ?? '').toLowerCase().includes(q))
    );
  }, [users, query]);

  const newThisMonth = useMemo(() => {
    const now = new Date();
    return users.filter((u) => {
      const d = new Date(joinedAt(u));
      return !Number.isNaN(d.getTime()) && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
  }, [users]);

  const hasDates = users.some((u) => joinedAt(u));
  const withPhoto = users.filter((u) => picture(u)).length;

  const tiles = [
    { label: 'Total users', value: stats?.totalUsers ?? users.length, bg: 'bg-marker' },
    ...(hasDates ? [{ label: 'Joined this month', value: newThisMonth, bg: 'bg-sky' }] : []),
    { label: 'With profile photo', value: withPhoto, bg: 'bg-blush' },
  ];

  return (
    <div className="wrap py-8 sm:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">Admin dashboard</h1>
          <p className="mt-2 text-mute">Welcome{admin?.name ? `, ${admin.name}` : ''}. Here is how the website is doing.</p>
        </div>
        <button className="btn btn-ghost" onClick={load} disabled={loading}>
          <RefreshIcon size={18} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <Alert>{error}</Alert>
      {loading && <Loader text="Loading dashboard..." />}

      {!loading && !error && (
        <>
          <div className="mb-8 grid gap-5 sm:grid-cols-3">
            {tiles.map((t, i) => (
              <div
                key={t.label}
                style={{ animationDelay: `${i * 90}ms` }}
                className={`animate-pop rounded-2xl border-2 border-line p-6 text-navy shadow-hard transition duration-200 hover:-translate-y-1 hover:shadow-hard-lg ${t.bg}`}
              >
                <p className="font-bold">{t.label}</p>
                <p className="mt-2 font-display text-6xl font-extrabold leading-none">
                  <CountUp value={t.value} />
                </p>
              </div>
            ))}
          </div>

          <div className="card overflow-hidden p-0 sm:p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <h2 className="text-2xl font-extrabold">Registered users</h2>
              <div className="relative">
                <SearchIcon size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
                <input
                  className="input w-72 max-w-full py-2 pl-9 text-sm"
                  type="search"
                  placeholder="Search name, email or contact"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            {filtered.length === 0 ? (
              <p className="px-5 pb-8 pt-4 text-center text-mute">
                {users.length === 0 ? 'No users have registered yet.' : 'No users match your search.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] text-left">
                  <thead className="bg-ink text-paper">
                    <tr>
                      <th className="px-5 py-3 font-bold">User</th>
                      <th className="px-5 py-3 font-bold">Email</th>
                      <th className="px-5 py-3 font-bold">Contact</th>
                      {hasDates && <th className="px-5 py-3 font-bold">Joined</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((u) => (
                      <tr key={u.id ?? u.email} className="border-t-2 border-line/30 transition-colors duration-150 hover:bg-marker/40">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar name={u.name || ''} picture={picture(u)} size={36} />
                            <strong>{u.name}</strong>
                          </div>
                        </td>
                        <td className="px-5 py-3">{u.email}</td>
                        <td className="px-5 py-3">{u.contact}</td>
                        {hasDates && <td className="px-5 py-3">{formatDate(joinedAt(u))}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
