from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoint_returns_ok() -> None:
    client = TestClient(app)

    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json()["data"]["status"] == "ok"


def test_openapi_contains_versioned_routes() -> None:
    client = TestClient(app)

    response = client.get("/openapi.json")

    assert response.status_code == 200
    paths = response.json()["paths"]
    assert "/api/v1/auth/login" in paths
    assert "/api/v1/digital-twin/live/{resource}/{entity_id}" in paths
    assert "/api/v1/ai-core/agents/run" in paths
    assert "/api/v1/workflows/instances" in paths
    assert "/api/v1/twin-engine/snapshot" in paths
    assert "/api/v1/integrations/dispatch" in paths
    assert "/api/v1/demo/status" in paths
    assert "/api/v1/reports/hospital-kpis" in paths
