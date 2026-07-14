"""SQLAlchemy ORM models for the complete HospitalOS AI backend schema."""

from datetime import date, datetime
from decimal import Decimal
from typing import Any
from uuid import UUID

from sqlalchemy import Boolean, Date, DateTime, ForeignKey, Index, Integer, Numeric, String, Text, UniqueConstraint
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.domain.enums import UserRole
from app.infrastructure.database import AuditMixin, Base


class ResourceModel(AuditMixin, Base):
    __abstract__ = True

    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    code: Mapped[str | None] = mapped_column(String(80), nullable=True, index=True)
    status: Mapped[str] = mapped_column(String(40), default="active", nullable=False, index=True)
    attributes: Mapped[dict[str, Any]] = mapped_column(JSONB, default=dict, nullable=False)


class User(AuditMixin, Base):
    __tablename__ = "users"
    __table_args__ = (
        UniqueConstraint("email", name="uq_users_email"),
        Index("ix_users_role_active", "role", "is_active"),
    )

    email: Mapped[str] = mapped_column(String(320), nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(80), default=UserRole.PATIENT.value, nullable=False)
    permissions: Mapped[list[str]] = mapped_column(JSONB, default=list, nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    hospital_id: Mapped[UUID | None] = mapped_column(ForeignKey("hospitals.id"), nullable=True, index=True)


class RefreshToken(AuditMixin, Base):
    __tablename__ = "refresh_tokens"

    user_id: Mapped[UUID] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    token_hash: Mapped[str] = mapped_column(String(128), nullable=False, unique=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(255), nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(80), nullable=True)


class ApiKey(AuditMixin, Base):
    __tablename__ = "api_keys"

    user_id: Mapped[UUID] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    key_hash: Mapped[str] = mapped_column(String(128), nullable=False, unique=True)
    prefix: Mapped[str] = mapped_column(String(16), nullable=False, index=True)
    permissions: Mapped[list[str]] = mapped_column(JSONB, default=list, nullable=False)
    expires_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    last_used_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Hospital(ResourceModel):
    __tablename__ = "hospitals"
    __table_args__ = (UniqueConstraint("code", name="uq_hospitals_code"),)

    timezone: Mapped[str] = mapped_column(String(80), default="UTC", nullable=False)


class Building(ResourceModel):
    __tablename__ = "buildings"

    hospital_id: Mapped[UUID] = mapped_column(ForeignKey("hospitals.id"), nullable=False, index=True)
    hospital: Mapped[Hospital] = relationship()


class Floor(ResourceModel):
    __tablename__ = "floors"

    building_id: Mapped[UUID] = mapped_column(ForeignKey("buildings.id"), nullable=False, index=True)
    level: Mapped[int] = mapped_column(Integer, nullable=False)
    building: Mapped[Building] = relationship()


class Room(ResourceModel):
    __tablename__ = "rooms"
    __table_args__ = (Index("ix_rooms_floor_status", "floor_id", "status"),)

    floor_id: Mapped[UUID] = mapped_column(ForeignKey("floors.id"), nullable=False, index=True)
    room_type: Mapped[str] = mapped_column(String(80), nullable=False)
    capacity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    floor: Mapped[Floor] = relationship()


class Bed(ResourceModel):
    __tablename__ = "beds"
    __table_args__ = (Index("ix_beds_room_status", "room_id", "status"),)

    room_id: Mapped[UUID] = mapped_column(ForeignKey("rooms.id"), nullable=False, index=True)
    patient_id: Mapped[UUID | None] = mapped_column(ForeignKey("patients.id"), nullable=True, index=True)
    room: Mapped[Room] = relationship()


class Department(ResourceModel):
    __tablename__ = "departments"

    hospital_id: Mapped[UUID] = mapped_column(ForeignKey("hospitals.id"), nullable=False, index=True)
    specialty: Mapped[str | None] = mapped_column(String(120), nullable=True)


class Doctor(ResourceModel):
    __tablename__ = "doctors"

    user_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    department_id: Mapped[UUID | None] = mapped_column(ForeignKey("departments.id"), nullable=True, index=True)
    license_number: Mapped[str | None] = mapped_column(String(120), nullable=True)
    specialty: Mapped[str | None] = mapped_column(String(120), nullable=True)
    available: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class Nurse(ResourceModel):
    __tablename__ = "nurses"

    user_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    department_id: Mapped[UUID | None] = mapped_column(ForeignKey("departments.id"), nullable=True, index=True)
    skill_tags: Mapped[list[str]] = mapped_column(JSONB, default=list, nullable=False)
    available: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class Patient(ResourceModel):
    __tablename__ = "patients"
    __table_args__ = (UniqueConstraint("mrn", name="uq_patients_mrn"),)

    hospital_id: Mapped[UUID | None] = mapped_column(ForeignKey("hospitals.id"), nullable=True, index=True)
    mrn: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    date_of_birth: Mapped[date | None] = mapped_column(Date, nullable=True)
    phone: Mapped[str | None] = mapped_column(String(80), nullable=True)
    email: Mapped[str | None] = mapped_column(String(320), nullable=True)


class Appointment(ResourceModel):
    __tablename__ = "appointments"
    __table_args__ = (Index("ix_appointments_patient_doctor", "patient_id", "doctor_id"),)

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    doctor_id: Mapped[UUID | None] = mapped_column(ForeignKey("doctors.id"), nullable=True, index=True)
    scheduled_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)


class MedicalRecord(ResourceModel):
    __tablename__ = "medical_records"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    doctor_id: Mapped[UUID | None] = mapped_column(ForeignKey("doctors.id"), nullable=True, index=True)
    encounter_id: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)
    diagnosis: Mapped[str | None] = mapped_column(Text, nullable=True)
    treatment_plan: Mapped[str | None] = mapped_column(Text, nullable=True)


class ICUStay(ResourceModel):
    __tablename__ = "icu_stays"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    bed_id: Mapped[UUID | None] = mapped_column(ForeignKey("beds.id"), nullable=True, index=True)
    admitted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    discharged_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class OperationTheatre(ResourceModel):
    __tablename__ = "operation_theatres"

    room_id: Mapped[UUID | None] = mapped_column(ForeignKey("rooms.id"), nullable=True, index=True)
    scheduled_start: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    scheduled_end: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class EmergencyCase(ResourceModel):
    __tablename__ = "emergency_cases"

    patient_id: Mapped[UUID | None] = mapped_column(ForeignKey("patients.id"), nullable=True, index=True)
    triage_level: Mapped[str | None] = mapped_column(String(40), nullable=True, index=True)
    arrived_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Ambulance(ResourceModel):
    __tablename__ = "ambulances"

    plate_number: Mapped[str | None] = mapped_column(String(80), nullable=True)
    latitude: Mapped[Decimal | None] = mapped_column(Numeric(10, 7), nullable=True)
    longitude: Mapped[Decimal | None] = mapped_column(Numeric(10, 7), nullable=True)
    eta_minutes: Mapped[int | None] = mapped_column(Integer, nullable=True)


class LabOrder(ResourceModel):
    __tablename__ = "lab_orders"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    ordered_by_id: Mapped[UUID | None] = mapped_column(ForeignKey("doctors.id"), nullable=True)
    specimen_type: Mapped[str | None] = mapped_column(String(120), nullable=True)


class RadiologyOrder(ResourceModel):
    __tablename__ = "radiology_orders"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    modality: Mapped[str | None] = mapped_column(String(80), nullable=True, index=True)
    contrast_required: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)


class PharmacyOrder(ResourceModel):
    __tablename__ = "pharmacy_orders"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    medication_code: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)
    quantity: Mapped[Decimal | None] = mapped_column(Numeric(12, 3), nullable=True)


class InventoryItem(ResourceModel):
    __tablename__ = "inventory_items"

    sku: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)
    quantity_on_hand: Mapped[Decimal] = mapped_column(Numeric(14, 3), default=0, nullable=False)
    reorder_point: Mapped[Decimal] = mapped_column(Numeric(14, 3), default=0, nullable=False)


class Bill(ResourceModel):
    __tablename__ = "bills"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), default=0, nullable=False)
    currency: Mapped[str] = mapped_column(String(3), default="USD", nullable=False)


class InsuranceClaim(ResourceModel):
    __tablename__ = "insurance_claims"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    bill_id: Mapped[UUID | None] = mapped_column(ForeignKey("bills.id"), nullable=True, index=True)
    payer: Mapped[str | None] = mapped_column(String(255), nullable=True, index=True)
    claim_number: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)


class Notification(ResourceModel):
    __tablename__ = "notifications"

    recipient_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    channel: Mapped[str] = mapped_column(String(40), nullable=False, index=True)
    subject: Mapped[str] = mapped_column(String(255), nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    delivered_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Report(ResourceModel):
    __tablename__ = "reports"

    report_type: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    requested_by_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    generated_file_id: Mapped[UUID | None] = mapped_column(ForeignKey("medical_files.id"), nullable=True)


class AnalyticsSnapshot(ResourceModel):
    __tablename__ = "analytics_snapshots"

    hospital_id: Mapped[UUID | None] = mapped_column(ForeignKey("hospitals.id"), nullable=True, index=True)
    snapshot_type: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    captured_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)


class AuditLog(ResourceModel):
    __tablename__ = "audit_logs"
    __table_args__ = (Index("ix_audit_actor_action", "actor_id", "action"),)

    actor_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    action: Mapped[str] = mapped_column(String(80), nullable=False, index=True)
    resource_type: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    resource_id: Mapped[UUID | None] = mapped_column(nullable=True, index=True)
    correlation_id: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)


class SystemSetting(ResourceModel):
    __tablename__ = "system_settings"
    __table_args__ = (UniqueConstraint("code", name="uq_system_settings_code"),)

    value: Mapped[dict[str, Any]] = mapped_column(JSONB, default=dict, nullable=False)


class MedicalFile(ResourceModel):
    __tablename__ = "medical_files"

    patient_id: Mapped[UUID | None] = mapped_column(ForeignKey("patients.id"), nullable=True, index=True)
    category: Mapped[str] = mapped_column(String(80), nullable=False, index=True)
    object_key: Mapped[str] = mapped_column(String(1024), nullable=False, unique=True)
    checksum_sha256: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    content_type: Mapped[str] = mapped_column(String(255), nullable=False)
    size_bytes: Mapped[int] = mapped_column(Integer, nullable=False)


class Device(ResourceModel):
    __tablename__ = "devices"

    room_id: Mapped[UUID | None] = mapped_column(ForeignKey("rooms.id"), nullable=True, index=True)
    device_type: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    manufacturer: Mapped[str | None] = mapped_column(String(120), nullable=True)


class Sensor(ResourceModel):
    __tablename__ = "sensors"

    device_id: Mapped[UUID] = mapped_column(ForeignKey("devices.id"), nullable=False, index=True)
    metric: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    unit: Mapped[str] = mapped_column(String(40), nullable=False)
    last_value: Mapped[dict[str, Any]] = mapped_column(JSONB, default=dict, nullable=False)


class PatientLocation(ResourceModel):
    __tablename__ = "patient_locations"

    patient_id: Mapped[UUID] = mapped_column(ForeignKey("patients.id"), nullable=False, index=True)
    room_id: Mapped[UUID | None] = mapped_column(ForeignKey("rooms.id"), nullable=True, index=True)
    bed_id: Mapped[UUID | None] = mapped_column(ForeignKey("beds.id"), nullable=True, index=True)
    observed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)


class EquipmentStatus(ResourceModel):
    __tablename__ = "equipment_statuses"

    device_id: Mapped[UUID] = mapped_column(ForeignKey("devices.id"), nullable=False, index=True)
    status_reason: Mapped[str | None] = mapped_column(Text, nullable=True)
    observed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)


class RoomStatusEvent(ResourceModel):
    __tablename__ = "room_status_events"

    room_id: Mapped[UUID] = mapped_column(ForeignKey("rooms.id"), nullable=False, index=True)
    observed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)


class AiInteraction(ResourceModel):
    __tablename__ = "ai_interactions"

    user_id: Mapped[UUID | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    capability: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    provider: Mapped[str] = mapped_column(String(120), nullable=False)
    prompt_hash: Mapped[str] = mapped_column(String(128), nullable=False)
    response_metadata: Mapped[dict[str, Any]] = mapped_column(JSONB, default=dict, nullable=False)


class AiPrediction(ResourceModel):
    __tablename__ = "ai_predictions"

    prediction_type: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    target_resource: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    target_id: Mapped[UUID | None] = mapped_column(nullable=True, index=True)
    confidence: Mapped[Decimal | None] = mapped_column(Numeric(5, 4), nullable=True)


class AgentRun(ResourceModel):
    __tablename__ = "agent_runs"

    agent_name: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


MODEL_BY_RESOURCE: dict[str, type[ResourceModel]] = {
    "hospitals": Hospital,
    "buildings": Building,
    "floors": Floor,
    "rooms": Room,
    "beds": Bed,
    "departments": Department,
    "doctors": Doctor,
    "nurses": Nurse,
    "patients": Patient,
    "appointments": Appointment,
    "medical_records": MedicalRecord,
    "icu_stays": ICUStay,
    "operation_theatres": OperationTheatre,
    "emergency_cases": EmergencyCase,
    "ambulances": Ambulance,
    "lab_orders": LabOrder,
    "radiology_orders": RadiologyOrder,
    "pharmacy_orders": PharmacyOrder,
    "inventory_items": InventoryItem,
    "bills": Bill,
    "insurance_claims": InsuranceClaim,
    "notifications": Notification,
    "reports": Report,
    "analytics_snapshots": AnalyticsSnapshot,
    "audit_logs": AuditLog,
    "system_settings": SystemSetting,
    "devices": Device,
    "sensors": Sensor,
    "patient_locations": PatientLocation,
    "equipment_statuses": EquipmentStatus,
    "room_status_events": RoomStatusEvent,
    "ai_interactions": AiInteraction,
    "ai_predictions": AiPrediction,
    "agent_runs": AgentRun,
}
