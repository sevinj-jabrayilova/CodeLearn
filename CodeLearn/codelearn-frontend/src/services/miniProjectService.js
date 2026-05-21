import api from './api';

/**
 * GET /api/mini-projects/current
 */
export async function getCurrentMiniProject() {
  const { data } = await api.get('/mini-projects/current');
  return data;
}

/**
 * POST /api/mini-projects/:id/submit
 */
export async function submitMiniProject(projectId, payload) {
  const { data } = await api.post(`/mini-projects/${projectId}/submit`, payload);
  return data;
}

/**
 * POST /api/mini-projects/:id/comments
 */
export async function addComment(projectId, { content, lineNumber }) {
  const { data } = await api.post(`/mini-projects/${projectId}/comments`, {
    content,
    lineNumber,
  });
  return data;
}
