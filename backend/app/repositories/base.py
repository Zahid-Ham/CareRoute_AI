"""Minimal persistence boundary interfaces for Phase 00 foundation."""

from typing import Protocol


class BackendHealthProbe(Protocol):
    """Protocol for checking configured persistence backend readiness."""

    def check_readiness(self) -> tuple[bool, str]:
        """Return (is_ready, detail_message)."""
        ...
