"""Domain and business exceptions."""


class HospitalOSError(Exception):
    status_code = 500
    error_code = "hospitalos_error"

    def __init__(self, message: str, *, details: dict[str, object] | None = None) -> None:
        super().__init__(message)
        self.message = message
        self.details = details or {}


class NotFoundError(HospitalOSError):
    status_code = 404
    error_code = "not_found"


class ConflictError(HospitalOSError):
    status_code = 409
    error_code = "conflict"


class BusinessRuleError(HospitalOSError):
    status_code = 422
    error_code = "business_rule_violation"


class AuthenticationError(HospitalOSError):
    status_code = 401
    error_code = "authentication_failed"


class AuthorizationError(HospitalOSError):
    status_code = 403
    error_code = "authorization_failed"


class ExternalServiceError(HospitalOSError):
    status_code = 503
    error_code = "external_service_unavailable"
