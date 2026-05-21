import api from './api';

/**
 * GET /api/groups/current
 */
export async function getCurrentGroup() {
  const { data } = await api.get('/groups/current');
  return data;
}

/**
 * GET /api/groups/:id/members
 */
export async function getGroupMembers(groupId) {
  const { data } = await api.get(`/groups/${groupId}/members`);
  return data;
}
