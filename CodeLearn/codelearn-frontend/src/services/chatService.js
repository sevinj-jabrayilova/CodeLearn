import api from './api';

/**
 * GET /api/chat/messages?partnerId=&limit=&before=
 */
export async function getMessages({ partnerId, groupId, limit = 50, before } = {}) {
  const { data } = await api.get('/chat/messages', {
    params: { partnerId, groupId, limit, before },
  });
  return data;
}

/**
 * POST /api/chat/messages
 */
export async function sendMessage({ content, partnerId, groupId }) {
  const { data } = await api.post('/chat/messages', { content, partnerId, groupId });
  return data;
}
