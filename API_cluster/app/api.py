import logging

from fastapi import APIRouter, HTTPException

from app.models import FrameCharacteristics
from app.services import Busy, QueryFailed, run_query

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/receive_characteristics")
def receive_characteristics(frame: FrameCharacteristics):
    """Consulta los videos que coinciden con las caracteristicas (tipos 1, 2 y 3)."""
    try:
        return run_query(frame)
    except Busy:
        raise HTTPException(status_code=503, detail="Servidor ocupado") from None
    except QueryFailed:
        raise HTTPException(status_code=502, detail="No se pudo consultar Hive") from None
