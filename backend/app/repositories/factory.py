"""Minimal repository/backend readiness factory for foundation health checks."""

import firebase_admin

from app.core.config import Settings
from app.schemas.common import ReadinessCheck


def check_persistence_readiness(settings: Settings) -> ReadinessCheck:
    """Evaluate persistence readiness without fabricating external connectivity."""
    if settings.DATA_BACKEND == "memory":
        return ReadinessCheck(
            status="ok",
            detail="In-memory adapter active for local development/testing.",
        )

    if firebase_admin._apps:
        mode = "emulator" if settings.FIREBASE_USE_EMULATORS else "credentials"
        return ReadinessCheck(
            status="ok",
            detail=f"Firebase Admin SDK initialized ({mode}).",
        )

    return ReadinessCheck(
        status="unavailable",
        detail="Firestore backend configured, but Firebase Admin SDK is not initialized.",
    )
