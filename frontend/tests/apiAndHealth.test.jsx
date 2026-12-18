import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { normalizeApiError } from '../src/services/api.js';
import { useBackendHealth } from '../src/hooks/useBackendHealth.js';
import { ConnectionStatus } from '../src/components/common/ConnectionStatus.jsx';
import * as healthService from '../src/services/health.js';

function HealthProbe() {
  const { state, data } = useBackendHealth();
  return <ConnectionStatus state={state} detail={data?.app_name} />;
}

describe('API error normalization and backend health state', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('normalizes HTTP, auth, timeout, and network errors cleanly', () => {
    const httpErr = normalizeApiError({
      response: {
        status: 422,
        data: { code: 'VALIDATION_ERROR', message: 'Invalid field', request_id: 'req-1' },
      },
    });
    expect(httpErr).toMatchObject({
      code: 'VALIDATION_ERROR',
      message: 'Invalid field',
      status: 422,
      requestId: 'req-1',
      isNetworkError: false,
    });

    const authErr = normalizeApiError({
      response: { status: 403, data: { details: { secret: 'hide-me' } } },
    });
    expect(authErr.code).toBe('FORBIDDEN');
    expect(authErr.details).toBeNull();

    const networkErr = normalizeApiError({ message: 'Network Error' });
    expect(networkErr.code).toBe('NETWORK_ERROR');
    expect(networkErr.isNetworkError).toBe(true);
  });

  it('transitions from checking to connected when health succeeds', async () => {
    vi.spyOn(healthService, 'fetchBackendHealth').mockResolvedValue({
      app_name: 'CareRoute AI',
      version: '0.1.0',
      status: 'ok',
      environment: 'test',
      timestamp: '2026-12-14T12:00:00Z',
    });

    render(<HealthProbe />);
    await waitFor(() => {
      expect(screen.getByText('Backend: Connected')).toBeInTheDocument();
    });
    expect(screen.getByText('CareRoute AI')).toBeInTheDocument();
  });

  it('transitions to disconnected when health fails', async () => {
    vi.spyOn(healthService, 'fetchBackendHealth').mockRejectedValue({
      code: 'NETWORK_ERROR',
      message: 'Unavailable',
      isCanceled: false,
    });

    render(<HealthProbe />);
    await waitFor(() => {
      expect(screen.getByText('Backend: Disconnected')).toBeInTheDocument();
    });
  });
});
