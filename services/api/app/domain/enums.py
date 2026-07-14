"""Domain enums shared across clean-architecture layers."""

from enum import StrEnum


class UserRole(StrEnum):
    SUPER_ADMIN = "super_admin"
    HOSPITAL_ADMIN = "hospital_admin"
    DOCTOR = "doctor"
    NURSE = "nurse"
    PATIENT = "patient"
    RECEPTIONIST = "receptionist"
    PHARMACIST = "pharmacist"
    LAB_TECHNICIAN = "lab_technician"
    RADIOLOGIST = "radiologist"
    EMERGENCY_STAFF = "emergency_staff"
    FINANCE = "finance"


class Permission(StrEnum):
    READ = "read"
    WRITE = "write"
    DELETE = "delete"
    ADMIN = "admin"
    APPROVE_AI_ACTION = "approve_ai_action"
    VIEW_AUDIT_LOG = "view_audit_log"
    MANAGE_SETTINGS = "manage_settings"
    MANAGE_BILLING = "manage_billing"
    MANAGE_CLINICAL = "manage_clinical"
    MANAGE_DIGITAL_TWIN = "manage_digital_twin"


class EntityStatus(StrEnum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    DRAFT = "draft"
    ARCHIVED = "archived"
    CANCELLED = "cancelled"


class BedStatus(StrEnum):
    AVAILABLE = "available"
    OCCUPIED = "occupied"
    RESERVED = "reserved"
    CLEANING = "cleaning"
    MAINTENANCE = "maintenance"
    ISOLATION = "isolation"


class RoomStatus(StrEnum):
    READY = "ready"
    OCCUPIED = "occupied"
    CLEANING = "cleaning"
    MAINTENANCE = "maintenance"
    CRITICAL = "critical"


class AppointmentStatus(StrEnum):
    SCHEDULED = "scheduled"
    CHECKED_IN = "checked_in"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    NO_SHOW = "no_show"


class BillingStatus(StrEnum):
    DRAFT = "draft"
    SUBMITTED = "submitted"
    PAID = "paid"
    DENIED = "denied"
    PARTIALLY_PAID = "partially_paid"


class NotificationChannel(StrEnum):
    EMAIL = "email"
    SMS = "sms"
    PUSH = "push"
    IN_APP = "in_app"


class AuditAction(StrEnum):
    CREATE = "create"
    READ = "read"
    UPDATE = "update"
    DELETE = "delete"
    LOGIN = "login"
    LOGOUT = "logout"
    APPROVE = "approve"
    EXPORT = "export"


class FileCategory(StrEnum):
    MEDICAL_REPORT = "medical_report"
    IMAGE = "image"
    SCAN = "scan"
    PDF = "pdf"
    ATTACHMENT = "attachment"


class AiCapability(StrEnum):
    COPILOT = "copilot"
    NATURAL_LANGUAGE_QUERY = "natural_language_query"
    MEDICAL_SUMMARY = "medical_summary"
    REPORT_GENERATION = "report_generation"
    PREDICTION = "prediction"
    SCHEDULING = "scheduling"
