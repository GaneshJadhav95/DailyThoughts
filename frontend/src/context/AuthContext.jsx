import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, userApi } from '../api/endpoints.js';
import { USER_TOKEN_KEY } from '../config/constants.js';
import { getErrorMessage } from '../utils/helpers.js';

const AuthContext = createContext(null);

// Your login returns { message, token }. Also accepts { data: { token } }.
const extractToken = (res) => res?.data?.token ?? res?.data?.data?.token ?? null;

const extractProfile = (res) => {
  const d = res?.data?.data ?? res?.data?.user ?? null;
  return Array.isArray(d) ? d[0] ?? null : d;
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(USER_TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [profileError, setProfileError] = useState('');

  const loadProfile = useCallback(async () => {
    setProfileError('');
    try {
      const res = await userApi.getProfile();
      const profile = extractProfile(res);
      if (!profile) throw new Error('Profile not found');
      setUser(profile);
    } catch (err) {
      setProfileError(getErrorMessage(err, 'Could not load your profile.'));
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadProfile();
    } else {
      setUser(null);
      setProfileError('');
    }
  }, [token, loadProfile]);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login({ email, password });
    const newToken = extractToken(res);
    if (!newToken) throw new Error('Login failed: the server did not send a token.');
    localStorage.setItem(USER_TOKEN_KEY, newToken);
    setUser(null);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(USER_TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ token, user, profileError, login, logout, reloadProfile: loadProfile }),
    [token, user, profileError, login, logout, loadProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
