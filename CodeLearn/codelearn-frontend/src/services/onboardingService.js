import api from './api';

/**
 * POST /api/onboarding/language
 */
export async function setLanguage(languageId) {
  const { data } = await api.post('/onboarding/language', { languageId });
  return data;
}

/**
 * GET /api/onboarding/assessment/:languageId
 */
export async function getAssessmentQuestions(languageId) {
  const { data } = await api.get(`/onboarding/assessment/${languageId}`);
  return data;
}

/**
 * POST /api/onboarding/assessment
 */
export async function submitAssessment({ languageId, answers }) {
  const { data } = await api.post('/onboarding/assessment', { languageId, answers });
  return data;
}

/**
 * POST /api/onboarding/mode
 */
export async function setLearningMode(mode) {
  const { data } = await api.post('/onboarding/mode', { mode });
  return data;
}

/**
 * POST /api/onboarding/match
 */
export async function startMatchmaking() {
  const { data } = await api.post('/onboarding/match');
  return data;
}

/**
 * GET /api/onboarding/match/status
 */
export async function getMatchStatus() {
  const { data } = await api.get('/onboarding/match/status');
  return data;
}
