import React, { createContext, useContext, useMemo, useState } from 'react';
import * as api from '../utils/clanApi';

interface AuthContextValue {
  session: api.AdminSession | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [session, setSession] = useState<api.AdminSession | null>(() => api.getSession());

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      signIn: async (email, password) => setSession(await api.signIn(email, password)),
      signOut: async () => {
        await api.signOut();
        setSession(null);
      }
    }),
    [session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}