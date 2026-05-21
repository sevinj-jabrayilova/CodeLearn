import api from './api';

/**
 * GET /api/users/me/badges
 */
export async function getBadges() {
  const { data } = await api.get('/users/me/badges');
  return data;
}

/**
 * GET /api/users/me/timeline
 */
export async function getProgressTimeline() {
  const { data } = await api.get('/users/me/timeline');
  return data;
}
