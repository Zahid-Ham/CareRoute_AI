import axios from 'axios';
import { env } from '../config/env.js';

let authTokenProvider = null;

/**
 * Register an async token provider (for Phase 01 Firebase Auth integration).
 */
export function setAuthTokenProvider(provider) {
  authTokenProvider = typeof provider === 'function' ? provider : null;
}

/**
 * Normalize Axios / HTTP / network errors into a consistent shape without
 * leaking sensitive request payloads.
 */
export function normalizeApiError(error) {
  if (axios.isCancel(error) || error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED') {
    return {
      code: 'REQUEST_CANCELED',
      message: 'The request was canceled.',
      status: null,
      details: null,
      requestId: null,
      isCanceled: true,
      isNetworkError: false,
    };
  }

  if (error?.response) {
    const { status, data, headers } = error.response;
    const isAuthError = status === 401 || status === 403;
    const fallbackCode =
      status === 401 ? 'UNAUTHORIZED' : status === 403 ? 'FORBIDDEN' : `HTTP_${status}`;
    const fallbackMessage =
      status === 401
        ? 'Authentication required.'
        : status === 403
          ? 'You do not have permission to perform this action.'
          : 'The server returned an error response.';

    return {
      code: data?.code || fallbackCode,
      message: data?.message || fallbackMessage,
      status,
      details: isAuthError ? null : (data?.details ?? null),
      requestId: data?.request_id || headers?.['x-request-id'] || null,
      isCanceled: false,
      isNetworkError: false,
    };
  }

  const isTimeout = error?.code === 'ECONNABORTED';
  return {
    code: isTimeout ? 'REQUEST_TIMEOUT' : 'NETWORK_ERROR',
    message: isTimeout
      ? 'Request timed out while waiting for the server.'
      : 'Unable to reach the CareRoute AI backend service.',
    status: null,
    details: null,
    requestId: null,
    isCanceled: false,
    isNetworkError: true,
  };
}

export function createApiClient(baseURL = env.apiBaseUrl) {
  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(async (config) => {
    if (authTokenProvider) {
      const token = await authTokenProvider();
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(normalizeApiError(error))
  );

  return client;
}

export const apiClient = createApiClient();
