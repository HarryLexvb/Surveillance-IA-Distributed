"""El API se prueba con una conexion Hive falsa: no hay red."""
import pytest
from fastapi.testclient import TestClient
from pyhive import hive

import main
from app import services, settings

ENDPOINT = "/receive_characteristics"


class FakeHive:
    def __init__(self):
        self.calls = []

    def cursor(self):
        return self

    def execute(self, sql, params):
        self.calls.append((sql, params))

    def fetchall(self):
        return [("synthetic_demo_1",)]

    def close(self):
        pass


@pytest.fixture
def fake(monkeypatch):
    monkeypatch.delenv("API_KEY", raising=False)
    database = FakeHive()
    monkeypatch.setattr(services, "connect", lambda: database)
    return database


def client(address="127.0.0.1"):
    return TestClient(main.create_app(), base_url="http://127.0.0.1", client=(address, 50000))


@pytest.mark.parametrize("value", ["x' OR '1'='1", "car; DROP TABLE objects", "car\n--", "car\\", "car%s", "a" * 33])
@pytest.mark.parametrize("field", ["environment_type", "object_name", "color", "proximity", "video_name"])
def test_sql_injection_is_rejected(fake, field, value):
    body = {"type": 2, "object_name": "car", field: value}
    if field == "video_name" and value == "a" * 33:
        value = body[field] = "a" * 81
    response = client().post(ENDPOINT, json=body)
    assert response.status_code == 422
    assert value not in response.text
    assert fake.calls == []


def test_values_are_bound_as_parameters(fake):
    response = client().post(ENDPOINT, json={"type": 1, "environment_type": "plaza"})
    assert response.json() == [{"video_name": "synthetic_demo_1"}]
    sql, params = fake.calls[0]
    assert "plaza" not in sql and params == {"environment_type": "plaza"}
    rendered = sql % hive._escaper.escape_args(params)
    assert "environment_type = 'plaza'" in rendered


def test_hive_errors_are_not_exposed(monkeypatch, fake):
    def broken():
        raise RuntimeError("secret-connection-detail")

    monkeypatch.setattr(services, "connect", broken)
    response = client().post(ENDPOINT, json={"type": 1, "environment_type": "plaza"})
    assert response.status_code == 502
    assert "secret" not in response.text


def test_without_key_only_loopback_is_served(fake):
    assert client("203.0.113.9").get("/").status_code == 403
    assert client().get("/").status_code == 200


def test_with_key_authentication_is_required(monkeypatch, fake):
    monkeypatch.setenv("API_KEY", "k" * 32)
    app = client("203.0.113.9")
    assert app.get("/").status_code == 401
    assert app.get("/", headers={"X-API-Key": "wrong"}).status_code == 401
    assert app.get("/", headers={"X-API-Key": "k" * 32}).status_code == 200


def test_body_size_host_and_docs(fake):
    assert client().post(ENDPOINT, content=b"x" * 5000).status_code == 413
    assert client().get("/", headers={"Host": "evil.example"}).status_code == 400
    assert client().get("/docs").status_code == 404


def test_public_bind_requires_key_and_tls(monkeypatch):
    for name in ("API_KEY", "SSL_CERTFILE", "SSL_KEYFILE", "API_HOST"):
        monkeypatch.delenv(name, raising=False)
    assert settings.bind_settings()[0] == "127.0.0.1"
    monkeypatch.setenv("API_HOST", "0.0.0.0")
    with pytest.raises(RuntimeError):
        settings.bind_settings()
    monkeypatch.setenv("API_KEY", "k" * 32)
    with pytest.raises(RuntimeError):
        settings.bind_settings()
