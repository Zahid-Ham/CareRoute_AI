"""Health and readiness endpoints."""

from datetime import UTC, datetime

from fastapi import APIRouter, Request, status
from fastapi.responses import JSONResponse

from app.core.config import Settings, get_settings
from app.repositories.factory import check_persistence_readiness
from app.schemas.common import HealthResponse, ReadinessResponse

router = APIRouter(tags=["health"])


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat().replace("+00:00", "Z")


def _resolve_settings(request: Request) -> Settings:
    return getattr(request.app.state, "settings", None) or get_settings()


@router.get("/health", response_model=HealthResponse, summary="Application liveness")
async def get_health(request: Request) -> HealthResponse:
    """Return service liveness metadata."""
    settings = _resolve_settings(request)
    return HealthResponse(
        app_name=settings.APP_NAME,
        version=settings.APP_VERSION,
        status="ok",
        environment=settings.APP_ENV,
        timestamp=_utc_now_iso(),
    )


@router.get("/ready", response_model=ReadinessResponse, summary="Dependency readiness")
async def get_readiness(request: Request) -> JSONResponse:
    """Return actual readiness of configured persistence dependencies."""
    settings = _resolve_settings(request)
    persistence_check = check_persistence_readiness(settings)
    is_ready = persistence_check.status == "ok"
    payload = ReadinessResponse(
        status="ready" if is_ready else "degraded",
        data_backend=settings.DATA_BACKEND,
        checks={"persistence": persistence_check},
        timestamp=_utc_now_iso(),
    )
    http_status = status.HTTP_200_OK if is_ready else status.HTTP_503_SERVICE_UNAVAILABLE
    return JSONResponse(status_code=http_status, content=payload.model_dump())
