import { getApp, getApps, initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { env } from '../config/env.js';

let emulatorsConnected = false;

/**
 * Initialize the Firebase client SDK lazily.
 * Never silently falls back to live Firebase when emulator mode is enabled.
 */
export function getFirebaseClient() {
  const { firebase, useFirebaseEmulators } = env;

  if (!firebase.projectId || (!useFirebaseEmulators && !firebase.apiKey)) {
    return {
      configured: false,
      app: null,
      auth: null,
      db: null,
      emulatorMode: useFirebaseEmulators,
    };
  }

  const app = getApps().length
    ? getApp()
    : initializeApp({
        projectId: firebase.projectId,
        apiKey: firebase.apiKey || 'demo-api-key',
        authDomain: firebase.authDomain || `${firebase.projectId}.firebaseapp.com`,
        storageBucket: firebase.storageBucket || undefined,
        messagingSenderId: firebase.messagingSenderId || undefined,
        appId: firebase.appId || undefined,
      });

  const auth = getAuth(app);
  const db = getFirestore(app);

  if (useFirebaseEmulators && !emulatorsConnected) {
    connectAuthEmulator(auth, firebase.authEmulatorUrl, { disableWarnings: true });
    connectFirestoreEmulator(db, firebase.firestoreEmulatorHost, firebase.firestoreEmulatorPort);
    emulatorsConnected = true;
  }

  return { configured: true, app, auth, db, emulatorMode: useFirebaseEmulators };
}
