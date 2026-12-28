"""API de consultas. Arranque recomendado: python main.py"""
import logging

import uvicorn
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.middleware.trustedhost import TrustedHostMiddleware

from app import settings
from app.api import router
from app.security import Guard

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
# PyHive escribe cada consulta completa en nivel INFO.
logging.getLogger("pyhive").setLevel(logging.WARNING)


async def invalid_request(request: Request, error: RequestValidationError):
    # No se devuelven los valores recibidos.
    fields = sorted({str(item["loc"][-1]) for item in error.errors()})
    return JSONResponse({"detail": "Solicitud invalida", "fields": fields}, status_code=422)


def create_app():
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
    app.include_router(router)
    app.add_exception_handler(RequestValidationError, invalid_request)

    @app.get("/")
    def read_root():
        return {"message": "Bienvenido a mi API"}

    app.add_middleware(Guard)
    app.add_middleware(TrustedHostMiddleware, allowed_hosts=settings.allowed_hosts())
    return app


app = create_app()

if __name__ == "__main__":
    host, port, cert, key = settings.bind_settings()
    uvicorn.run(
        app,
        host=host,
        port=port,
        ssl_certfile=cert,
        ssl_keyfile=key,
        limit_concurrency=32,
        timeout_keep_alive=5,
        proxy_headers=False,
    )
