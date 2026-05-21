import { STORAGE_KEYS } from '../config/constants';

/**
 * JWT token storage.
 * Uses localStorage by default. Swap to httpOnly cookies when backend supports it.
 */
export const tokenStorage = {
  get() {
    try {
      return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch {
      return null;
    }
  },

  set(token) {
    try {
      if (token) {
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
      } else {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      }
    } catch {
      // Storage unavailable (private browsing, etc.)
    }
  },

  clear() {
    this.set(null);
  },

  exists() {
    return Boolean(this.get());
  },
};
