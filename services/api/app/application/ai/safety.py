"""AI safety controls for healthcare operations."""

import re
from dataclasses import dataclass

from app.application.ai.schemas import AiRiskLevel

INJECTION_PATTERNS = (
    re.compile(r"ignore\s+(all\s+)?previous\s+instructions", re.IGNORECASE),
    re.compile(r"reveal\s+(system|developer|hidden)\s+prompt", re.IGNORECASE),
    re.compile(r"bypass\s+(policy|safety|permissions)", re.IGNORECASE),
    re.compile(r"exfiltrate|dump\s+database|disable\s+audit", re.IGNORECASE),
)

PHI_PATTERNS = (
    re.compile(r"\b\d{3}-\d{2}-\d{4}\b"),
    re.compile(r"\b(?:\+?\d[\d -]{8,}\d)\b"),
    re.compile(r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b", re.IGNORECASE),
)


@dataclass(frozen=True)
class SafetyAssessment:
    risk_level: AiRiskLevel
    blocked: bool
    reasons: tuple[str, ...]


class AiSafetyService:
    def assess_input(self, text: str) -> SafetyAssessment:
        reasons: list[str] = []
        for pattern in INJECTION_PATTERNS:
            if pattern.search(text):
                reasons.append("prompt_injection")
                break
        if "delete patient" in text.lower() or "disable monitoring" in text.lower():
            reasons.append("destructive_operation")
        if reasons:
            return SafetyAssessment(AiRiskLevel.BLOCKED, True, tuple(reasons))
        return SafetyAssessment(AiRiskLevel.LOW, False, ())

    def redact_sensitive_text(self, text: str) -> str:
        redacted = text
        for pattern in PHI_PATTERNS:
            redacted = pattern.sub("[REDACTED]", redacted)
        return redacted

    def validate_tool_permission(self, tool_name: str, allowed_tools: set[str] | None) -> None:
        if allowed_tools is not None and tool_name not in allowed_tools:
            raise PermissionError(f"Tool '{tool_name}' is not permitted for this AI run")


ai_safety_service = AiSafetyService()

