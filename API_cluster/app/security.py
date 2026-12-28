"""Autenticacion y limite de tamano aplicados antes de leer el cuerpo."""
import hmac

from starlette.responses import JSONResponse

from app import settings

MAX_BODY_BYTES = 4096


class Guard:
    """
    Sin API_KEY solo se atiende a clientes de loopback, sin importar como se
    arranque el servidor. Con API_KEY se exige la cabecera X-API-Key.
    """

    def __init__(self, app):
        self.app = app
        self.key = settings.api_key().encode()

    async def __call__(self, scope, receive, send):
        if scope["type"] == "lifespan":
            return await self.app(scope, receive, send)
        if scope["type"] != "http":
            return None

        headers = dict(scope["headers"])
        if self.key:
            if not hmac.compare_digest(headers.get(b"x-api-key", b""), self.key):
                return await self._reject(401, "No autorizado", scope, receive, send)
        else:
            client = scope.get("client")
            if not client or not settings.is_loopback(client[0]):
                return await self._reject(403, "Solo acceso local", scope, receive, send)

        body = bytearray()
        more_body = True
        while more_body:
            message = await receive()
            if message["type"] != "http.request":
                return None
            body.extend(message.get("body", b""))
            if len(body) > MAX_BODY_BYTES:
                return await self._reject(413, "Cuerpo demasiado grande", scope, receive, send)
            more_body = message.get("more_body", False)

        delivered = False

        async def replay():
            nonlocal delivered
            if delivered:
                return await receive()
            delivered = True
            return {"type": "http.request", "body": bytes(body), "more_body": False}

        return await self.app(scope, replay, send)

    async def _reject(self, status, detail, scope, receive, send):
        await JSONResponse({"detail": detail}, status_code=status)(scope, receive, send)
