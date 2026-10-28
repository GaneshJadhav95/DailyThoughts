import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { adminApi } from '../api/endpoints.js';
import { ADMIN_INFO_KEY, ADMIN_TOKEN_KEY } from '../config/constants.js';

const AdminAuthContext = createContext(null);

const readAdmin = () => {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_INFO_KEY) || 'null');
  } catch {
    return null;
  }
};

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY));
  const [admin, setAdmin] = useState(readAdmin);

  const login = useCallback(async (email, password) => {
    const res = await adminApi.login({ email, password });
    // Your admin login returns { data: { admin, token } }
    const newToken = res?.data?.data?.token ?? res?.data?.token;
    const info = res?.data?.data?.admin ?? null;
    if (!newToken) throw new Error('Login failed: the server did not send a token.');
    localStorage.setItem(ADMIN_TOKEN_KEY, newToken);
    localStorage.setItem(ADMIN_INFO_KEY, JSON.stringify(info));
    setToken(newToken);
    setAdmin(info);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_INFO_KEY);
    setToken(null);
    setAdmin(null);
  }, []);

  const value = useMemo(() => ({ token, admin, login, logout }), [token, admin, login, logout]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export const useAdminAuth = () => useContext(AdminAuthContext);
