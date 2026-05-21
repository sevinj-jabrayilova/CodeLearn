import { useCallback, useState } from 'react';
import { useSignalR } from './useSignalR';

/**
 * Real-time partner/group check-in status via SignalR.
 */
export function usePartnerStatus({ enabled = true } = {}) {
  const [partnerStatus, setPartnerStatus] = useState(null);
  const [groupStatuses, setGroupStatuses] = useState([]);

  const handlePartnerCheckedIn = useCallback((status) => {
    setPartnerStatus(status);
  }, []);

  const handleGroupStatusChanged = useCallback((statuses) => {
    setGroupStatuses(statuses);
  }, []);

  const { isConnected, on, off } = useSignalR('partner', {
    enabled,
    onConnected: (connection) => {
      connection.on('PartnerCheckedIn', handlePartnerCheckedIn);
      connection.on('PartnerStatusChanged', handlePartnerCheckedIn);
      connection.on('GroupStatusChanged', handleGroupStatusChanged);
    },
  });

  return {
    partnerStatus,
    groupStatuses,
    isConnected,
    on,
    off,
  };
}
