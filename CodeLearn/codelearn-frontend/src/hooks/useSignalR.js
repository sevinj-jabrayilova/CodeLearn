import { useCallback, useEffect, useRef, useState } from 'react';
import { createHubConnection, startHubConnection, stopHubConnection } from '../services/signalR';
import { useAuth } from './useAuth';

/**
 * Manage a SignalR hub connection lifecycle.
 * @param {'chat'|'partner'|'collaboration'} hubName
 * @param {{ enabled?: boolean, onConnected?: Function, onDisconnected?: Function }} options
 */
export function useSignalR(hubName, { enabled = true, onConnected, onDisconnected } = {}) {
  const { isAuthenticated } = useAuth();
  const connectionRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState(null);

  const connect = useCallback(async () => {
    if (!enabled || !isAuthenticated) return null;

    try {
      const connection = createHubConnection(hubName);
      connectionRef.current = connection;

      connection.onreconnected(() => {
        setIsConnected(true);
        onConnected?.(connection);
      });

      connection.onclose(() => {
        setIsConnected(false);
        onDisconnected?.();
      });

      await startHubConnection(connection);
      setIsConnected(true);
      setError(null);
      onConnected?.(connection);
      return connection;
    } catch (err) {
      setError(err.message || 'Failed to connect');
      setIsConnected(false);
      return null;
    }
  }, [hubName, enabled, isAuthenticated, onConnected, onDisconnected]);

  const disconnect = useCallback(async () => {
    await stopHubConnection(connectionRef.current);
    connectionRef.current = null;
    setIsConnected(false);
  }, []);

  useEffect(() => {
    if (enabled && isAuthenticated) {
      connect();
    }
    return () => {
      disconnect();
    };
  }, [enabled, isAuthenticated, hubName]); // eslint-disable-line react-hooks/exhaustive-deps

  const on = useCallback((eventName, handler) => {
    connectionRef.current?.on(eventName, handler);
  }, []);

  const off = useCallback((eventName, handler) => {
    connectionRef.current?.off(eventName, handler);
  }, []);

  const invoke = useCallback(async (methodName, ...args) => {
    if (!connectionRef.current || !isConnected) {
      throw new Error('SignalR not connected');
    }
    return connectionRef.current.invoke(methodName, ...args);
  }, [isConnected]);

  return {
    connection: connectionRef.current,
    isConnected,
    error,
    connect,
    disconnect,
    on,
    off,
    invoke,
  };
}
