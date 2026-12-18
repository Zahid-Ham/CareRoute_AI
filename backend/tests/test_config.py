"""Tests for environment configuration and production safety guards."""

import pytest
from app.core.config import Settings
from pydantic import ValidationError


def test_default_development_settings_valid() -> None:
    settings = Settings(_env_file=None)
    assert settings.APP_ENV == "development"
    assert settings.DATA_BACKEND == "memory"
    assert settings.FIREBASE_USE_EMULATORS is True


def test_invalid_port_rejected() -> None:
    with pytest.raises(ValidationError):
        Settings(_env_file=None, APP_PORT=70000)


def test_production_rejects_emulators() -> None:
    with pytest.raises(ValidationError, match="FIREBASE_USE_EMULATORS"):
        Settings(
            _env_file=None,
            APP_ENV="production",
            DATA_BACKEND="firestore",
            FIREBASE_USE_EMULATORS=True,
            FIREBASE_PROJECT_ID="careroute-prod",
            GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
            CORS_ALLOWED_ORIGINS=["https://careroute.example.com"],
        )


def test_production_rejects_memory_backend() -> None:
    with pytest.raises(ValidationError, match="DATA_BACKEND"):
        Settings(
            _env_file=None,
            APP_ENV="production",
            DATA_BACKEND="memory",
            FIREBASE_USE_EMULATORS=False,
            FIREBASE_PROJECT_ID="careroute-prod",
            GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
            CORS_ALLOWED_ORIGINS=["https://careroute.example.com"],
        )


def test_production_rejects_demo_project_and_wildcard_cors() -> None:
    with pytest.raises(ValidationError, match="FIREBASE_PROJECT_ID"):
        Settings(
            _env_file=None,
            APP_ENV="production",
            DATA_BACKEND="firestore",
            FIREBASE_USE_EMULATORS=False,
            FIREBASE_PROJECT_ID="demo-careroute",
            GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
            CORS_ALLOWED_ORIGINS=["https://careroute.example.com"],
        )

    with pytest.raises(ValidationError, match="CORS_ALLOWED_ORIGINS"):
        Settings(
            _env_file=None,
            APP_ENV="production",
            DATA_BACKEND="firestore",
            FIREBASE_USE_EMULATORS=False,
            FIREBASE_PROJECT_ID="careroute-prod",
            GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
            CORS_ALLOWED_ORIGINS=["*"],
        )


def test_production_valid_configuration_passes() -> None:
    settings = Settings(
        _env_file=None,
        APP_ENV="production",
        DATA_BACKEND="firestore",
        FIREBASE_USE_EMULATORS=False,
        FIREBASE_PROJECT_ID="careroute-prod",
        GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
        CORS_ALLOWED_ORIGINS=["https://careroute.example.com"],
    )
    assert settings.APP_ENV == "production"
