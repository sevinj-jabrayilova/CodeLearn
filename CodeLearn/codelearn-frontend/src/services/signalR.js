import * as signalR from '@microsoft/signalr';
import { SIGNALR_URL } from '../config/env';
import { tokenStorage } from '../utils/tokenStorage';

/** @typedef {'chat'|'partner'|'collaboration'} HubName */

const HUB_PATHS = {
  chat: '/chat',
  partner: '/partner',
  collaboration: '/collaboration',
};

/**
 * Create a SignalR hub connection with JWT auth.
 * @param {HubName} hubName
 * @returns {signalR.HubConnection}
 */
export function createHubConnection(hubName) {
  const path = HUB_PATHS[hubName];
  if (!path) {
    throw new Error(`Unknown SignalR hub: ${hubName}`);
  }

  const token = tokenStorage.get();

  return new signalR.HubConnectionBuilder()
    .withUrl(`${SIGNALR_URL}${path}`, {
      accessTokenFactory: () => tokenStorage.get() || '',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    .withAutomaticReconnect([0, 2000, 5000, 10000, 30000])
    .configureLogging(signalR.LogLevel.Information)
    .build();
}

/**
 * Start a hub connection safely.
 * @param {signalR.HubConnection} connection
 */
export async function startHubConnection(connection) {
  if (connection.state === signalR.HubConnectionState.Connected) {
    return connection;
  }
  if (connection.state === signalR.HubConnectionState.Disconnected) {
    await connection.start();
  }
  return connection;
}

/**
 * Stop and dispose a hub connection.
 * @param {signalR.HubConnection|null} connection
 */
export async function stopHubConnection(connection) {
  if (!connection) return;
  try {
    if (connection.state !== signalR.HubConnectionState.Disconnected) {
      await connection.stop();
    }
  } catch {
    // Connection may already be stopped
  }
}

export { signalR };
