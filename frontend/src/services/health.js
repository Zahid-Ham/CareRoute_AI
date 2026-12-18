import { apiClient } from './api.js';

/**
 * Fetch backend liveness from GET /api/v1/health.
 */
export async function fetchBackendHealth({ signal } = {}) {
  const response = await apiClient.get('/health', { signal });
  return response.data;
}
