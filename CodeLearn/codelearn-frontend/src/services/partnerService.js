import api from './api';

/**
 * GET /api/partners/current
 */
export async function getCurrentPartner() {
  const { data } = await api.get('/partners/current');
  return data;
}

/**
 * POST /api/partners/check-in
 */
export async function checkIn() {
  const { data } = await api.post('/partners/check-in');
  return data;
}

/**
 * POST /api/partners/request-hint
 */
export async function requestPartnerHint() {
  const { data } = await api.post('/partners/request-hint');
  return data;
}
