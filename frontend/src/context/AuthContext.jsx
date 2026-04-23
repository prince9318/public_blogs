import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(undefined);
const AUTH_STORAGE_KEY = 'blog_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem(AUTH_STORAGE_KEY);
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function syncSession() {
      try {
        const currentUser = await authService.me();
        setUser(currentUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
      } catch {
        setUser(null);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      } finally {
        setLoading(false);
      }
    }
    syncSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      async login(email, password) {
        const loggedInUser = await authService.login(email, password);
        setUser(loggedInUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(loggedInUser));
      },
      async signup(name, email, password) {
        const signedUpUser = await authService.signup(name, email, password);
        setUser(signedUpUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(signedUpUser));
      },
      async logout() {
        await authService.logout();
        setUser(null);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      },
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
