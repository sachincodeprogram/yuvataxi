import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as adminApi from '../../lib/adminApi';

const TOKEN_KEY = 'admin_token';
const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [email, setEmail] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    if (!token) {
      setInitializing(false);
      return undefined;
    }

    adminApi
      .fetchMe(token)
      .then((data) => {
        if (!cancelled) setEmail(data.email);
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback(async (emailInput, password) => {
    const data = await adminApi.login(emailInput, password);
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setEmail(data.email);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setEmail(null);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ token, email, initializing, isAuthed: !!token, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}
