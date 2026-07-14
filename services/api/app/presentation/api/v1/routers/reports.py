"""Report generation APIs."""

from fastapi import APIRouter, Depends

from app.application.schemas import ApiEnvelope, ReportRequest, UserRead
from app.application.services import ReportService
from app.domain.enums import Permission
from app.presentation.dependencies import get_correlation_id, get_report_service, require_permissions

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.post("/daily", response_model=ApiEnvelope[dict[str, object]])
async def daily_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "daily"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/monthly", response_model=ApiEnvelope[dict[str, object]])
async def monthly_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "monthly"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/department", response_model=ApiEnvelope[dict[str, object]])
async def department_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "department"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/revenue", response_model=ApiEnvelope[dict[str, object]])
async def revenue_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_BILLING)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "revenue"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/patient", response_model=ApiEnvelope[dict[str, object]])
async def patient_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_CLINICAL)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "patient"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/doctor", response_model=ApiEnvelope[dict[str, object]])
async def doctor_report(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.MANAGE_CLINICAL)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "doctor"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)


@router.post("/hospital-kpis", response_model=ApiEnvelope[dict[str, object]])
async def hospital_kpis(
    payload: ReportRequest,
    service: ReportService = Depends(get_report_service),
    _user: UserRead = Depends(require_permissions(Permission.READ)),
    correlation_id: str | None = Depends(get_correlation_id),
) -> ApiEnvelope[dict[str, object]]:
    data = await service.request_report(payload.model_copy(update={"report_type": "hospital_kpis"}))
    return ApiEnvelope(data=data, correlation_id=correlation_id)
