import api from './api';

/**
 * GET /api/admin/stats
 */
export async function getPlatformStats() {
  const { data } = await api.get('/admin/stats');
  return data;
}

/**
 * GET /api/admin/users
 */
export async function getUsers({ page = 1, pageSize = 20, search = '' } = {}) {
  const { data } = await api.get('/admin/users', { params: { page, pageSize, search } });
  return data;
}

/**
 * GET /api/admin/roadmaps
 */
export async function getRoadmaps({ language, level } = {}) {
  const { data } = await api.get('/admin/roadmaps', { params: { language, level } });
  return data;
}

/**
 * POST /api/admin/roadmaps
 */
export async function createRoadmap(roadmap) {
  const { data } = await api.post('/admin/roadmaps', roadmap);
  return data;
}

/**
 * PUT /api/admin/roadmaps/:id
 */
export async function updateRoadmap(id, roadmap) {
  const { data } = await api.put(`/admin/roadmaps/${id}`, roadmap);
  return data;
}

/**
 * DELETE /api/admin/roadmaps/:id
 */
export async function deleteRoadmap(id) {
  const { data } = await api.delete(`/admin/roadmaps/${id}`);
  return data;
}
