import api from './api';

/**
 * GET /api/quiz/weekly
 */
export async function getWeeklyQuiz() {
  const { data } = await api.get('/quiz/weekly');
  return data;
}

/**
 * POST /api/quiz/submit
 */
export async function submitQuiz({ answers, timeSpentSeconds }) {
  const { data } = await api.post('/quiz/submit', { answers, timeSpentSeconds });
  return data;
}
