"""Tests for health and readiness endpoints."""

from datetime import datetime

from app.core.config import Settings
from app.main import create_app
from fastapi.testclient import TestClient


def test_health_endpoint_returns_ok(client: TestClient) -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    data = response.json()
    assert data["app_name"] == "CareRoute AI"
    assert data["version"] == "0.1.0"
    assert data["status"] == "ok"
    assert data["environment"] == "test"
    assert data["timestamp"].endswith("Z")
    parsed = datetime.fromisoformat(data["timestamp"].replace("Z", "+00:00"))
    assert parsed.tzinfo is not None


def test_readiness_endpoint_memory_backend(client: TestClient) -> None:
    response = client.get("/api/v1/ready")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ready"
    assert data["data_backend"] == "memory"
    assert data["checks"]["persistence"]["status"] == "ok"


def test_readiness_reports_degraded_when_firestore_uninitialized() -> None:
    settings = Settings(APP_ENV="test", DATA_BACKEND="firestore", FIREBASE_USE_EMULATORS=True)
    app = create_app(settings=settings)
    # Use TestClient without entering lifespan so Firebase Admin is not initialized.
    client_no_lifespan = TestClient(app)
    response = client_no_lifespan.get("/api/v1/ready")
    assert response.status_code == 503
    data = response.json()
    assert data["status"] == "degraded"
    assert data["checks"]["persistence"]["status"] == "unavailable"


def test_correlation_id_is_propagated_and_generated(client: TestClient) -> None:
    custom_id = "req-test-12345"
    resp_custom = client.get("/api/v1/health", headers={"X-Request-ID": custom_id})
    assert resp_custom.headers.get("X-Request-ID") == custom_id

    resp_auto = client.get("/api/v1/health")
    assert resp_auto.headers.get("X-Request-ID")
