/**
 * Centralized, validated frontend environment configuration.
 * Never place server secrets in VITE_* environment variables.
 */

function parseBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === '') return fallback;
  return String(value).toLowerCase() === 'true';
}

function parsePort(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

const raw = import.meta.env || {};

const appMode = raw.VITE_APP_MODE || (raw.MODE === 'production' ? 'production' : 'development');
const useFirebaseEmulators = parseBoolean(
  raw.VITE_USE_FIREBASE_EMULATORS,
  appMode !== 'production'
);

if (appMode === 'production' && useFirebaseEmulators) {
  throw new Error(
    'Invalid configuration: VITE_USE_FIREBASE_EMULATORS cannot be true in production.'
  );
}

export const env = Object.freeze({
  appName: raw.VITE_APP_NAME || 'CareRoute AI',
  apiBaseUrl: (raw.VITE_API_BASE_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, ''),
  wsBaseUrl: (raw.VITE_WS_BASE_URL || 'ws://localhost:8000').replace(/\/+$/, ''),
  appMode,
  useFirebaseEmulators,
  firebase: Object.freeze({
    projectId: raw.VITE_FIREBASE_PROJECT_ID || 'demo-careroute',
    apiKey: raw.VITE_FIREBASE_API_KEY || (useFirebaseEmulators ? 'demo-api-key' : ''),
    authDomain: raw.VITE_FIREBASE_AUTH_DOMAIN || '',
    storageBucket: raw.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: raw.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: raw.VITE_FIREBASE_APP_ID || '',
    authEmulatorUrl: raw.VITE_FIREBASE_AUTH_EMULATOR_URL || 'http://127.0.0.1:9099',
    firestoreEmulatorHost: raw.VITE_FIRESTORE_EMULATOR_HOST || '127.0.0.1',
    firestoreEmulatorPort: parsePort(raw.VITE_FIRESTORE_EMULATOR_PORT, 8080),
  }),
});
