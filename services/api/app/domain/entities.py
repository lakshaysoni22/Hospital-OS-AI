"""Pure domain entities used by services and tests.

The authoritative persistence shape lives in infrastructure ORM models. These dataclasses keep
business-facing concepts independent from SQLAlchemy and FastAPI.
"""

from dataclasses import dataclass, field
from datetime import UTC, date, datetime
from decimal import Decimal
from uuid import UUID, uuid4

from app.domain.enums import (
    AppointmentStatus,
    BedStatus,
    BillingStatus,
    EntityStatus,
    FileCategory,
    RoomStatus,
    UserRole,
)


@dataclass(slots=True)
class AuditMetadata:
    id: UUID = field(default_factory=uuid4)
    created_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    updated_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    deleted_at: datetime | None = None


@dataclass(slots=True)
class User(AuditMetadata):
    email: str = ""
    full_name: str = ""
    role: UserRole = UserRole.PATIENT
    permissions: set[str] = field(default_factory=set)
    is_active: bool = True


@dataclass(slots=True)
class Hospital(AuditMetadata):
    name: str = ""
    code: str = ""
    timezone: str = "UTC"
    status: EntityStatus = EntityStatus.ACTIVE


@dataclass(slots=True)
class Department(AuditMetadata):
    hospital_id: UUID = field(default_factory=uuid4)
    name: str = ""
    code: str = ""
    specialty: str = ""


@dataclass(slots=True)
class Doctor(AuditMetadata):
    user_id: UUID = field(default_factory=uuid4)
    department_id: UUID = field(default_factory=uuid4)
    license_number: str = ""
    specialty: str = ""
    available: bool = True


@dataclass(slots=True)
class Patient(AuditMetadata):
    hospital_id: UUID = field(default_factory=uuid4)
    mrn: str = ""
    full_name: str = ""
    date_of_birth: date | None = None
    acuity_level: str = "routine"
    consent_flags: dict[str, bool] = field(default_factory=dict)


@dataclass(slots=True)
class Appointment(AuditMetadata):
    patient_id: UUID = field(default_factory=uuid4)
    doctor_id: UUID = field(default_factory=uuid4)
    scheduled_at: datetime = field(default_factory=lambda: datetime.now(UTC))
    status: AppointmentStatus = AppointmentStatus.SCHEDULED


@dataclass(slots=True)
class MedicalRecord(AuditMetadata):
    patient_id: UUID = field(default_factory=uuid4)
    encounter_id: str = ""
    diagnosis: str = ""
    treatment_plan: str = ""


@dataclass(slots=True)
class Room(AuditMetadata):
    floor_id: UUID = field(default_factory=uuid4)
    room_number: str = ""
    room_type: str = ""
    status: RoomStatus = RoomStatus.READY


@dataclass(slots=True)
class Bed(AuditMetadata):
    room_id: UUID = field(default_factory=uuid4)
    bed_number: str = ""
    status: BedStatus = BedStatus.AVAILABLE
    patient_id: UUID | None = None


@dataclass(slots=True)
class Bill(AuditMetadata):
    patient_id: UUID = field(default_factory=uuid4)
    amount: Decimal = Decimal("0.00")
    currency: str = "USD"
    status: BillingStatus = BillingStatus.DRAFT


@dataclass(slots=True)
class MedicalFile(AuditMetadata):
    patient_id: UUID | None = None
    category: FileCategory = FileCategory.ATTACHMENT
    object_key: str = ""
    checksum_sha256: str = ""
    content_type: str = "application/octet-stream"
