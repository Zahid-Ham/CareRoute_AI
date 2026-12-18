"""Firebase Admin initialization and security boundary helpers."""

import logging
import os

import firebase_admin
from firebase_admin import credentials

from app.core.config import Settings

logger = logging.getLogger(__name__)


def init_firebase_app(settings: Settings) -> firebase_admin.App | None:
    """Initialize Firebase Admin SDK when Firestore backend is active.

    In memory mode, returns None without contacting Firebase.
    In emulator mode, configures emulator host environment variables and never
    falls back to live Firebase credentials.
    """
    if settings.DATA_BACKEND != "firestore":
        logger.info(
            "DATA_BACKEND=%s; skipping Firebase Admin initialization.", settings.DATA_BACKEND
        )
        return None

    if firebase_admin._apps:
        return firebase_admin.get_app()

    if settings.FIREBASE_USE_EMULATORS:
        if settings.APP_ENV == "production":
            raise RuntimeError("Firebase emulators cannot be used in production.")
        os.environ["FIRESTORE_EMULATOR_HOST"] = settings.FIRESTORE_EMULATOR_HOST
        os.environ["FIREBASE_AUTH_EMULATOR_HOST"] = settings.FIREBASE_AUTH_EMULATOR_HOST
        logger.info(
            "Initializing Firebase Admin SDK in emulator mode for project=%s",
            settings.FIREBASE_PROJECT_ID,
        )
        return firebase_admin.initialize_app(options={"projectId": settings.FIREBASE_PROJECT_ID})

    cred_path = settings.GOOGLE_APPLICATION_CREDENTIALS.strip()
    if not cred_path:
        raise RuntimeError(
            "GOOGLE_APPLICATION_CREDENTIALS is required when FIREBASE_USE_EMULATORS is False."
        )

    cred = credentials.Certificate(cred_path)
    return firebase_admin.initialize_app(cred, options={"projectId": settings.FIREBASE_PROJECT_ID})
