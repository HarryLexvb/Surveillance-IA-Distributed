"""Configuracion del API leida del entorno. Falla de forma segura."""
import os

LOOPBACK_HOSTS = frozenset({"127.0.0.1", "localhost", "::1"})
MIN_KEY_LENGTH = 32


def is_loopback(host):
    return host in LOOPBACK_HOSTS


def api_key():
    key = os.getenv("API_KEY", "")
    if key and len(key) < MIN_KEY_LENGTH:
        raise RuntimeError(f"API_KEY debe tener al menos {MIN_KEY_LENGTH} caracteres")
    return key


def allowed_hosts():
    raw = os.getenv("API_ALLOWED_HOSTS", "127.0.0.1,localhost")
    hosts = [h.strip() for h in raw.split(",") if h.strip()]
    if not hosts or "*" in hosts:
        raise RuntimeError("API_ALLOWED_HOSTS debe listar nombres explicitos")
    return hosts


def bind_settings():
    """Devuelve (host, puerto, certfile, keyfile). Exigir TLS y clave fuera de loopback."""
    host = os.getenv("API_HOST", "127.0.0.1")
    port = int(os.getenv("API_PORT", "1234"))
    cert = os.getenv("SSL_CERTFILE") or None
    key = os.getenv("SSL_KEYFILE") or None
    if not is_loopback(host) and not (api_key() and cert and key):
        raise RuntimeError(
            "Para escuchar fuera de loopback defina API_KEY, SSL_CERTFILE y SSL_KEYFILE"
        )
    return host, port, cert, key
