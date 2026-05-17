import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthResponse, UserRole } from './types';

type AuthState = {
  token: string;
  userName: string;
  role: UserRole;
};

type AuthContextType = {
  auth: AuthState | null;
  isAuthenticated: boolean;
  login: (payload: AuthResponse) => void;
  logout: () => void;
};

const STORAGE_KEY = 'factory_auth';
const AuthContext = createContext<AuthContextType | null>(null);

function getInitialAuth(): AuthState | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthState;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState | null>(() => getInitialAuth());

  const value = useMemo<AuthContextType>(
    () => ({
      auth,
      isAuthenticated: !!auth?.token,
      login: (payload) => {
        const nextState: AuthState = {
          token: payload.token,
          userName: payload.userName,
          role: payload.role
        };
        setAuth(nextState);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      },
      logout: () => {
        setAuth(null);
        localStorage.removeItem(STORAGE_KEY);
      }
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
