import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';
import { tokenStorage } from '../utils/tokenStorage';
import { getErrorMessage } from '../utils/errorMessages';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const clearError = useCallback(() => setError(null), []);

  const bootstrap = useCallback(async () => {
    if (!tokenStorage.exists()) {
      setIsLoading(false);
      return;
    }

    try {
      const data = await authService.getCurrentUser();
      setUser(data);
    } catch {
      tokenStorage.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const login = useCallback(async (credentials) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await authService.login(credentials);
      const token = data.token || data.accessToken;
      if (token) tokenStorage.set(token);
      setUser(data.user || data);
      return data;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await authService.register(payload);
      const token = data.token || data.accessToken;
      if (token) tokenStorage.set(token);
      setUser(data.user || data);
      return data;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Proceed with local logout even if API fails
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      error,
      clearError,
      login,
      register,
      logout,
      setUser,
    }),
    [user, isLoading, error, clearError, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
