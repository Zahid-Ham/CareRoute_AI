"""Centralized application configuration and environment validation."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=True,
    )

    APP_NAME: str = "CareRoute AI"
    APP_VERSION: str = "0.1.0"
    APP_ENV: Literal["development", "test", "staging", "production"] = "development"
    APP_HOST: str = "127.0.0.1"
    APP_PORT: int = Field(default=8000, ge=1, le=65535)
    LOG_LEVEL: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = "INFO"
    CORS_ALLOWED_ORIGINS: list[str] = Field(
        default_factory=lambda: ["http://localhost:5173", "http://127.0.0.1:5173"]
    )

    DATA_BACKEND: Literal["memory", "firestore"] = "memory"
    FIREBASE_PROJECT_ID: str = "demo-careroute"
    FIREBASE_USE_EMULATORS: bool = True
    FIRESTORE_EMULATOR_HOST: str = "127.0.0.1:8080"
    FIREBASE_AUTH_EMULATOR_HOST: str = "127.0.0.1:9099"
    GOOGLE_APPLICATION_CREDENTIALS: str = ""

    OSRM_BASE_URL: str = "https://router.project-osrm.org"

    @model_validator(mode="after")
    def validate_environment_safety(self) -> "Settings":
        """Enforce strict safety invariants for production and emulator modes."""
        if self.APP_ENV == "production":
            if self.FIREBASE_USE_EMULATORS:
                raise ValueError("FIREBASE_USE_EMULATORS must be False in production.")
            if self.DATA_BACKEND != "firestore":
                raise ValueError("DATA_BACKEND must be 'firestore' in production.")
            if not self.FIREBASE_PROJECT_ID or self.FIREBASE_PROJECT_ID.startswith("demo-"):
                raise ValueError("A non-demo FIREBASE_PROJECT_ID is required in production.")
            if not self.GOOGLE_APPLICATION_CREDENTIALS.strip():
                raise ValueError("GOOGLE_APPLICATION_CREDENTIALS must be configured in production.")
            if not self.CORS_ALLOWED_ORIGINS or "*" in self.CORS_ALLOWED_ORIGINS:
                raise ValueError(
                    "Explicit non-wildcard CORS_ALLOWED_ORIGINS required in production."
                )

        if self.DATA_BACKEND == "firestore" and self.FIREBASE_USE_EMULATORS:
            if not self.FIRESTORE_EMULATOR_HOST.strip():
                raise ValueError(
                    "FIRESTORE_EMULATOR_HOST is required when using Firestore emulators."
                )

        return self


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached application settings."""
    return Settings()
