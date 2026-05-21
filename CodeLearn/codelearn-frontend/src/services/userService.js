import api from './api';

/**
 * GET /api/users/me
 */
export async function getProfile() {
  const { data } = await api.get('/users/me');
  return data;
}

/**
 * PUT /api/users/me
 */
export async function updateProfile(updates) {
  const { data } = await api.put('/users/me', updates);
  return data;
}

/**
 * GET /api/users/me/stats
 */
export async function getUserStats() {
  const { data } = await api.get('/users/me/stats');
  return data;
}
