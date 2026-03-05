import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';
import { authApi } from '../lib/api';

export type UserRole = 'poster' | 'pro';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (
    email: string,
    password: string,
    role: UserRole,
    name?: string
  ) => Promise<void>;
}

const TOKEN_KEY = 'rr_token';

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const restoreSession = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { user: u } = await authApi.me();
      setUser(u as User);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { token, user: u } = await authApi.login(email, password);
      localStorage.setItem(TOKEN_KEY, token);
      setUser(u as User);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const signup = useCallback(
    async (
      email: string,
      password: string,
      role: UserRole,
      name?: string
    ) => {
      setLoading(true);
      try {
        const { token, user: u } = await authApi.signup(
          email,
          password,
          role,
          name
        );
        localStorage.setItem(TOKEN_KEY, token);
        setUser(u as User);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const value: AuthContextValue = {
    user,
    loading,
    login,
    logout,
    signup,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
