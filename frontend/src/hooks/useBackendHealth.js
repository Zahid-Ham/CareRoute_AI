import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchBackendHealth } from '../services/health.js';

/**
 * Hook tracking actual backend connectivity:
 * 'checking' | 'connected' | 'degraded' | 'disconnected'
 */
export function useBackendHealth() {
  const [state, setState] = useState('checking');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const checkHealth = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState('checking');
    setError(null);

    try {
      const payload = await fetchBackendHealth({ signal: controller.signal });
      if (controller.signal.aborted) return;

      setData(payload);
      if (payload?.status === 'degraded') {
        setState('degraded');
      } else if (payload?.status === 'ok') {
        setState('connected');
      } else {
        setState('degraded');
      }
    } catch (err) {
      if (err?.isCanceled || controller.signal.aborted) return;
      setData(null);
      setError(err);
      setState('disconnected');
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    checkHealth();
    return () => {
      abortRef.current?.abort();
    };
  }, [checkHealth]);

  return {
    state,
    data,
    error,
    refresh: checkHealth,
  };
}
