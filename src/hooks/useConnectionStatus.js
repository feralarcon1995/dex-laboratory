import { useState, useEffect } from 'react';

export const useConnectionStatus = () => {
  const [status, setStatus] = useState({
    isOnline: navigator.onLine,
    lastOnlineAt: navigator.onLine ? Date.now() : null,
    lastOfflineAt: !navigator.onLine ? Date.now() : null
  });

  useEffect(() => {
    const handleOnline = () => {
      setStatus((prev) => ({
        ...prev,
        isOnline: true,
        lastOnlineAt: Date.now()
      }));
    };

    const handleOffline = () => {
      setStatus((prev) => ({
        ...prev,
        isOnline: false,
        lastOfflineAt: Date.now()
      }));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const wasRecentlyOffline = status.lastOfflineAt
    ? Date.now() - status.lastOfflineAt < 30000
    : false;

  return {
    isOnline: status.isOnline,
    isOffline: !status.isOnline,
    lastOnlineAt: status.lastOnlineAt,
    lastOfflineAt: status.lastOfflineAt,
    wasRecentlyOffline
  };
};
