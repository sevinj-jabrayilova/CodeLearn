import api from './api';

/**
 * POST /api/auth/register
 */
export async function register({ email, username, password }) {
  const { data } = await api.post('/auth/register', { email, username, password });
  return data;
}

/**
 * POST /api/auth/login
 */
export async function login({ email, password }) {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
}

/**
 * POST /api/auth/logout
 */
export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}

/**
 * POST /api/auth/refresh
 */
export async function refreshToken() {
  const { data } = await api.post('/auth/refresh');
  return data;
}

/**
 * GET /api/auth/me — validate current session
 */
export async function getCurrentUser() {
  const { data } = await api.get('/auth/me');
  return data;
}
