"""Shared Pydantic schemas for API responses and health checks."""

from typing import Any, Literal

from pydantic import BaseModel, Field


class ErrorResponse(BaseModel):
    """Standardized error payload returned by all API error handlers."""

    code: str
    message: str
    details: Any = None
    request_id: str


class HealthResponse(BaseModel):
    """Application liveness response."""

    app_name: str
    version: str
    status: Literal["ok"]
    environment: str
    timestamp: str = Field(description="UTC ISO-8601 timestamp")


class ReadinessCheck(BaseModel):
    """Status of an individual backend dependency check."""

    status: Literal["ok", "unavailable", "not_configured"]
    detail: str


class ReadinessResponse(BaseModel):
    """Application dependency readiness response."""

    status: Literal["ready", "degraded"]
    data_backend: Literal["memory", "firestore"]
    checks: dict[str, ReadinessCheck]
    timestamp: str = Field(description="UTC ISO-8601 timestamp")
