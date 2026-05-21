import api from './api';

/**
 * GET /api/leaderboard?period=weekly|monthly&scope=local|global
 */
export async function getLeaderboard({ period = 'weekly', scope = 'global' } = {}) {
  const { data } = await api.get('/leaderboard', { params: { period, scope } });
  return data;
}
