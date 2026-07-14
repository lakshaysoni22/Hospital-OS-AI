"""Workflow definitions for real hospital operations."""

from itertools import pairwise

from app.application.workflows.schemas import WorkflowDefinition, WorkflowStep, WorkflowTransition, WorkflowType


def _steps(keys: list[str], *, ai: list[str] | None = None) -> list[WorkflowStep]:
    return [
        WorkflowStep(
            key=key,
            label=key.replace("_", " ").title(),
            notification_events=[f"{key}.completed"],
            ai_assistance=ai or ["ai_summary", "risk_prediction"],
            validation_rules=["actor_has_permission", "subject_exists", "audit_context_present"],
        )
        for key in keys
    ]


def _linear_transitions(keys: list[str]) -> list[WorkflowTransition]:
    return [
        WorkflowTransition(
            from_step=left,
            to_step=right,
            event=f"complete_{left}",
            business_rules=["validate_required_fields", "write_timeline", "publish_domain_event"],
        )
        for left, right in pairwise(keys)
    ]


WORKFLOW_STEP_MAP: dict[WorkflowType, list[str]] = {
    WorkflowType.PATIENT_JOURNEY: [
        "registration",
        "appointment_booking",
        "token_generation",
        "reception_check_in",
        "identity_verification",
        "insurance_verification",
        "vitals_collection",
        "doctor_consultation",
        "prescription",
        "lab_orders",
        "radiology_orders",
        "medication",
        "admission_decision",
        "bed_allocation",
        "treatment_plan",
        "nursing_care",
        "daily_progress_notes",
        "discharge_planning",
        "billing",
        "payment",
        "discharge_summary",
        "follow_up_appointment",
        "feedback",
        "medical_record_archive",
    ],
    WorkflowType.OPD: [
        "queue_management",
        "doctor_assignment",
        "consultation",
        "prescription",
        "lab_request",
        "radiology_request",
        "payment",
        "follow_up",
    ],
    WorkflowType.IPD: [
        "admission",
        "ward_assignment",
        "room_assignment",
        "bed_assignment",
        "nursing_tasks",
        "doctor_rounds",
        "medication",
        "investigations",
        "treatment_updates",
        "progress_notes",
        "transfers",
        "discharge",
    ],
    WorkflowType.EMERGENCY: [
        "patient_arrival",
        "triage",
        "priority_assignment",
        "critical_alerts",
        "emergency_doctor_assignment",
        "bed_assignment",
        "emergency_treatment",
        "emergency_surgery",
        "icu_transfer",
        "discharge",
    ],
    WorkflowType.AMBULANCE: [
        "emergency_request",
        "dispatch",
        "gps_tracking",
        "eta",
        "hospital_notification",
        "patient_handover",
        "completion",
    ],
    WorkflowType.DOCTOR: [
        "daily_schedule",
        "appointments",
        "consultation",
        "clinical_notes",
        "prescription",
        "lab_orders",
        "radiology_orders",
        "referrals",
        "admission_decision",
        "discharge_approval",
    ],
    WorkflowType.NURSE: [
        "shift_assignment",
        "patient_monitoring",
        "medication_administration",
        "vitals",
        "care_tasks",
        "alerts",
        "shift_handover",
    ],
    WorkflowType.LABORATORY: [
        "order_received",
        "sample_collection",
        "barcode",
        "processing",
        "quality_check",
        "approval",
        "result_publishing",
        "critical_result_alerts",
    ],
    WorkflowType.RADIOLOGY: [
        "scan_booking",
        "technician_assignment",
        "imaging",
        "report_generation",
        "doctor_review",
        "publishing",
    ],
    WorkflowType.PHARMACY: [
        "prescription_validation",
        "drug_interaction_check",
        "stock_validation",
        "dispensing",
        "inventory_update",
        "reorder_alerts",
    ],
    WorkflowType.SURGERY: [
        "surgery_scheduling",
        "ot_preparation",
        "equipment_check",
        "pre_op_checklist",
        "surgery",
        "post_op_recovery",
        "transfer",
    ],
    WorkflowType.ICU: [
        "admission",
        "continuous_monitoring",
        "ventilator_management",
        "critical_alerts",
        "daily_review",
        "transfer",
        "discharge",
    ],
    WorkflowType.BED_MANAGEMENT: [
        "availability",
        "cleaning",
        "maintenance",
        "reservation",
        "assignment",
        "transfer",
        "discharge",
    ],
    WorkflowType.BILLING: [
        "service_charges",
        "lab_charges",
        "radiology_charges",
        "medication_charges",
        "insurance",
        "invoice",
        "payment",
        "receipt",
        "refund",
    ],
    WorkflowType.INSURANCE: [
        "policy_verification",
        "pre_authorization",
        "claim_submission",
        "claim_tracking",
        "settlement",
    ],
    WorkflowType.INVENTORY: [
        "medicine",
        "consumables",
        "equipment",
        "suppliers",
        "purchase_orders",
        "stock_alerts",
        "expiry_alerts",
    ],
    WorkflowType.ADMINISTRATION: [
        "hospital_setup",
        "departments",
        "users",
        "roles",
        "permissions",
        "shift_management",
        "holiday_calendar",
        "audit_logs",
    ],
}


def build_workflow_definitions() -> dict[WorkflowType, WorkflowDefinition]:
    definitions: dict[WorkflowType, WorkflowDefinition] = {}
    for workflow_type, keys in WORKFLOW_STEP_MAP.items():
        definitions[workflow_type] = WorkflowDefinition(
            type=workflow_type,
            name=workflow_type.value.replace("_", " ").title(),
            description=f"Enterprise {workflow_type.value.replace('_', ' ')} workflow with timeline and AI assistance.",
            initial_step=keys[0],
            terminal_steps={keys[-1]},
            steps=_steps(keys),
            transitions=_linear_transitions(keys),
        )
    return definitions


workflow_definitions = build_workflow_definitions()
