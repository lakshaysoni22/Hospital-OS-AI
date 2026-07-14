"""Prediction services for operational hospital capacity planning."""

from decimal import Decimal
from statistics import mean

from app.application.ai.schemas import AiRiskLevel, PredictionKind, PredictionRequest, PredictionResult


class PredictionEngine:
    def forecast(self, request: PredictionRequest) -> PredictionResult:
        values = [value for value in request.recent_values if value >= 0]
        trend = 0.0
        if len(values) >= 2:
            midpoint = max(len(values) // 2, 1)
            trend = mean(values[midpoint:]) - mean(values[:midpoint])
        baseline = values[-1] if values else request.current_value
        horizon_factor = min(request.horizon_hours / 24, 30)
        forecast = max(0.0, baseline + trend * horizon_factor)
        utilization = forecast / request.capacity if request.capacity else 0
        if utilization >= 0.95:
            risk = AiRiskLevel.HIGH
        elif utilization >= 0.8:
            risk = AiRiskLevel.MEDIUM
        else:
            risk = AiRiskLevel.LOW
        return PredictionResult(
            kind=request.kind,
            forecast_value=round(forecast, 2),
            confidence=Decimal("0.78") if values else Decimal("0.62"),
            risk_level=risk,
            drivers=self._drivers(request.kind, trend, utilization),
            recommendations=self._recommendations(request.kind, risk),
        )

    def _drivers(self, kind: PredictionKind, trend: float, utilization: float) -> list[str]:
        direction = "increasing" if trend > 0 else "stable or decreasing"
        drivers = [f"{kind.value} trend is {direction}"]
        if utilization:
            drivers.append(f"projected utilization is {utilization:.0%}")
        return drivers

    def _recommendations(self, kind: PredictionKind, risk: AiRiskLevel) -> list[str]:
        if risk is AiRiskLevel.HIGH:
            return [
                f"Open escalation protocol for {kind.value.replace('_', ' ')}",
                "Notify command center and department lead",
                "Prepare contingency capacity within the next planning window",
            ]
        if risk is AiRiskLevel.MEDIUM:
            return ["Pre-stage staff and inventory", "Increase monitoring cadence"]
        return ["Continue standard monitoring", "Keep forecast active for drift detection"]


prediction_engine = PredictionEngine()
