import api from './api';

/**
 * GET /api/tasks/today
 */
export async function getTodayTask() {
  const { data } = await api.get('/tasks/today');
  return data;
}

/**
 * GET /api/tasks/:id
 */
export async function getTask(taskId) {
  const { data } = await api.get(`/tasks/${taskId}`);
  return data;
}

/**
 * POST /api/tasks/:id/complete
 */
export async function completeTask(taskId, payload = {}) {
  const { data } = await api.post(`/tasks/${taskId}/complete`, payload);
  return data;
}

/**
 * POST /api/tasks/:id/hint
 */
export async function requestHint(taskId) {
  const { data } = await api.post(`/tasks/${taskId}/hint`);
  return data;
}

/**
 * PUT /api/tasks/:id/progress
 */
export async function saveTaskProgress(taskId, { code, notes }) {
  const { data } = await api.put(`/tasks/${taskId}/progress`, { code, notes });
  return data;
}
