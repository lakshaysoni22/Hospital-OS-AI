"""Central module registry for modular-monolith endpoints and infrastructure mappings."""

from dataclasses import dataclass

from app.domain.enums import Permission


@dataclass(frozen=True, slots=True)
class ModuleDefinition:
    resource: str
    path: str
    title: str
    permissions: tuple[Permission, ...]
    searchable_fields: tuple[str, ...] = ("name", "code", "status")


MODULES: tuple[ModuleDefinition, ...] = (
    ModuleDefinition("hospitals", "hospitals", "Hospitals", (Permission.ADMIN,)),
    ModuleDefinition("departments", "departments", "Departments", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("doctors", "doctors", "Doctors", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("nurses", "nurses", "Nurses", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("patients", "patients", "Patients", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("appointments", "appointments", "Appointments", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("medical_records", "medical-records", "Medical Records", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("beds", "beds", "Bed Management", (Permission.MANAGE_DIGITAL_TWIN,)),
    ModuleDefinition("icu_stays", "icu", "ICU", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("operation_theatres", "operation-theatres", "Operation Theatres", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("emergency_cases", "emergency", "Emergency", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("ambulances", "ambulances", "Ambulances", (Permission.MANAGE_DIGITAL_TWIN,)),
    ModuleDefinition("lab_orders", "laboratory", "Laboratory", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("radiology_orders", "radiology", "Radiology", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("pharmacy_orders", "pharmacy", "Pharmacy", (Permission.MANAGE_CLINICAL,)),
    ModuleDefinition("inventory_items", "inventory", "Inventory", (Permission.WRITE,)),
    ModuleDefinition("bills", "billing", "Billing", (Permission.MANAGE_BILLING,)),
    ModuleDefinition("insurance_claims", "insurance", "Insurance", (Permission.MANAGE_BILLING,)),
    ModuleDefinition("notifications", "notifications", "Notifications", (Permission.READ,)),
    ModuleDefinition("reports", "reports", "Reports", (Permission.READ,)),
    ModuleDefinition("analytics_snapshots", "analytics", "Analytics", (Permission.READ,)),
    ModuleDefinition("audit_logs", "audit-logs", "Audit Logs", (Permission.VIEW_AUDIT_LOG,)),
    ModuleDefinition("system_settings", "system-settings", "System Settings", (Permission.MANAGE_SETTINGS,)),
)

MODULE_BY_RESOURCE = {module.resource: module for module in MODULES}
MODULE_BY_PATH = {module.path: module for module in MODULES}
