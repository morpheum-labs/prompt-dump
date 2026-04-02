import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { UserSession } from '../domain/types';
import { loginOrRegister } from '../services/mockApi';

const STORAGE_KEY = 'npc_user';

interface AuthContextValue {
  user: UserSession | null;
  loginOpen: boolean;
  setLoginOpen: (v: boolean) => void;
  walletOpen: boolean;
  setWalletOpen: (v: boolean) => void;
  login: (email: string, username: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): UserSession | null {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return null;
    return JSON.parse(s) as UserSession;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(() => readStoredUser());
  const [loginOpen, setLoginOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);

  const login = useCallback(async (email: string, username: string) => {
    const r = await loginOrRegister(email, username);
    const session: UserSession = {
      email: r.email,
      username: r.username,
      is_admin: r.is_admin,
      my_npc_id: r.my_npc_id,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    setLoginOpen(false);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loginOpen,
      setLoginOpen,
      walletOpen,
      setWalletOpen,
      login,
      logout,
    }),
    [user, loginOpen, walletOpen, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
