import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, AuthState } from '@/types';
import { authApi } from '@/services/api';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 🔐 Check existing session on app load
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('reviewflix_token');

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await authApi.getCurrentUser(token);
        setUser(currentUser);
      } catch {
        localStorage.removeItem('reviewflix_token');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // 🔑 LOGIN
  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await authApi.login({ email, password });

        if (result?.token && result?.user) {
          localStorage.setItem('reviewflix_token', result.token);
          setUser(result.user);
          return true;
        }

        setError('Invalid email or password');
        return false;
      } catch {
        setError('Login failed. Please try again.');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 📝 REGISTER
  const register = useCallback(
    async (
      username: string,
      email: string,
      password: string
    ): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await authApi.register({
          username,
          email,
          password,
        });

        if (result?.token && result?.user) {
          localStorage.setItem('reviewflix_token', result.token);
          setUser(result.user);
          return true;
        }

        setError('Registration failed');
        return false;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Registration failed');
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // 🚪 LOGOUT
  const logout = useCallback(async (): Promise<void> => {
    try {
      await authApi.logout(); // optional backend call
    } catch {
      // ignore backend logout errors
    } finally {
      localStorage.removeItem('reviewflix_token');
      setUser(null);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        logout,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 🎯 Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

