import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

const DEMO_USERNAME = 'creativetechnology';
const DEMO_PASSWORD = 'DXB@2026';

type AuthContextValue = {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      login: (username, password) => {
        const valid = username.trim().toLowerCase() === DEMO_USERNAME && password === DEMO_PASSWORD;
        setIsAuthenticated(valid);
        return valid;
      },
      logout: () => setIsAuthenticated(false),
    }),
    [isAuthenticated],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
