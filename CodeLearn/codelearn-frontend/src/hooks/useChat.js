import { useCallback, useState } from 'react';
import { useSignalR } from './useSignalR';
import * as chatService from '../services/chatService';

/**
 * Chat state with REST history + SignalR real-time updates.
 */
export function useChat({ partnerId, groupId, enabled = true } = {}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const { isConnected, invoke, on, off } = useSignalR('chat', {
    enabled,
    onConnected: (connection) => {
      connection.on('ReceiveMessage', handleNewMessage);
    },
  });

  const loadMessages = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await chatService.getMessages({ partnerId, groupId });
      setMessages(data.messages || data || []);
    } finally {
      setIsLoading(false);
    }
  }, [partnerId, groupId]);

  const sendMessage = useCallback(
    async (content) => {
      if (isConnected) {
        await invoke('SendMessage', { content, partnerId, groupId });
      } else {
        const message = await chatService.sendMessage({ content, partnerId, groupId });
        setMessages((prev) => [...prev, message]);
      }
    },
    [isConnected, invoke, partnerId, groupId]
  );

  return {
    messages,
    isLoading,
    isConnected,
    loadMessages,
    sendMessage,
    on,
    off,
  };
}
