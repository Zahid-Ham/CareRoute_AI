"""Tests for standardized error responses, CORS, and production docs gating."""

from app.core.config import Settings
from app.core.errors import AppError
from app.main import create_app
from fastapi.testclient import TestClient


def test_not_found_returns_standardized_error(client: TestClient) -> None:
    response = client.get("/api/v1/does-not-exist", headers={"X-Request-ID": "err-404"})
    assert response.status_code == 404
    data = response.json()
    assert data["code"] == "HTTP_404"
    assert data["request_id"] == "err-404"
    assert "message" in data
    assert "details" in data


def test_app_error_handler_formats_response(test_settings: Settings) -> None:
    app = create_app(settings=test_settings)

    @app.get("/api/v1/_test-error")
    async def trigger_error() -> None:
        raise AppError(code="TEST_DOMAIN_ERROR", message="Controlled failure", status_code=409)

    with TestClient(app) as client:
        response = client.get("/api/v1/_test-error", headers={"X-Request-ID": "err-409"})
        assert response.status_code == 409
        assert response.json() == {
            "code": "TEST_DOMAIN_ERROR",
            "message": "Controlled failure",
            "details": None,
            "request_id": "err-409",
        }


def test_cors_allows_configured_origin_and_blocks_others(client: TestClient) -> None:
    allowed = client.get("/api/v1/health", headers={"Origin": "http://localhost:5173"})
    assert allowed.status_code == 200
    assert allowed.headers.get("access-control-allow-origin") == "http://localhost:5173"

    disallowed = client.get("/api/v1/health", headers={"Origin": "https://evil.example.com"})
    assert disallowed.status_code == 200
    assert "access-control-allow-origin" not in disallowed.headers


def test_production_disables_openapi_docs() -> None:
    prod_settings = Settings(
        _env_file=None,
        APP_ENV="production",
        DATA_BACKEND="firestore",
        FIREBASE_USE_EMULATORS=False,
        FIREBASE_PROJECT_ID="careroute-prod",
        GOOGLE_APPLICATION_CREDENTIALS="/secrets/sa.json",
        CORS_ALLOWED_ORIGINS=["https://careroute.example.com"],
    )
    app = create_app(settings=prod_settings)
    assert app.docs_url is None
    assert app.openapi_url is None
