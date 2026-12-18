"""Pytest fixtures for isolated backend testing."""

import pytest
from app.core.config import Settings
from app.main import create_app
from fastapi.testclient import TestClient


@pytest.fixture
def test_settings() -> Settings:
    """Return isolated test settings that never touch live Firebase or OSRM."""
    return Settings(
        APP_ENV="test",
        DATA_BACKEND="memory",
        FIREBASE_USE_EMULATORS=True,
        CORS_ALLOWED_ORIGINS=["http://localhost:5173"],
    )


@pytest.fixture
def client(test_settings: Settings) -> TestClient:
    """Create a FastAPI TestClient with lifespan enabled."""
    app = create_app(settings=test_settings)
    with TestClient(app) as test_client:
        yield test_client
