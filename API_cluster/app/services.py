"""Consultas a Hive. Los valores del usuario viajan siempre como parametros."""
import logging
import os
import threading

from pyhive import hive

from app.models import FrameCharacteristics

logger = logging.getLogger(__name__)

MAX_ROWS = 1000
MAX_CONCURRENT_QUERIES = 4
_slots = threading.BoundedSemaphore(MAX_CONCURRENT_QUERIES)


class Busy(Exception):
    pass


class QueryFailed(Exception):
    pass


def build_query(frame: FrameCharacteristics):
    """Devuelve (sql, parametros). El SQL solo contiene texto fijo y marcadores."""
    if frame.type == 1:
        return (
            "SELECT video_name FROM scenarios "
            f"WHERE environment_type = %(environment_type)s LIMIT {MAX_ROWS}",
            {"environment_type": frame.environment_type},
        )

    params = {"object_name": frame.object_name}
    if frame.type == 2:
        sql = "SELECT video_name, sec FROM objects WHERE object_name = %(object_name)s"
        if frame.color:
            sql += " AND color = %(color)s"
            params["color"] = frame.color
        if frame.proximity:
            sql += " AND proximity = %(proximity)s"
            params["proximity"] = frame.proximity
        return f"{sql} LIMIT {MAX_ROWS}", params

    return (
        "SELECT video_name, sec, COUNT(*) AS object_count FROM objects "
        "WHERE object_name = %(object_name)s "
        f"GROUP BY video_name, sec ORDER BY object_count DESC LIMIT {MAX_ROWS}",
        params,
    )


def connect():
    return hive.Connection(
        host=os.getenv("HIVE_HOST", "127.0.0.1"),
        port=int(os.getenv("HIVE_PORT", "10000")),
        username=os.getenv("HIVE_USERNAME", "hive"),
        database=os.getenv("HIVE_DATABASE", "default"),
    )


def run_query(frame: FrameCharacteristics):
    if not _slots.acquire(blocking=False):
        raise Busy()
    try:
        sql, params = build_query(frame)
        connection = connect()
        try:
            cursor = connection.cursor()
            try:
                cursor.execute(sql, params)
                rows = cursor.fetchall()
            finally:
                cursor.close()
        finally:
            connection.close()
    except Exception as error:
        # Solo el tipo: el mensaje de Hive puede incluir la consulta o datos.
        logger.error("Fallo la consulta a Hive (%s)", type(error).__name__)
        raise QueryFailed() from None
    finally:
        _slots.release()

    keys = {1: ("video_name",), 2: ("video_name", "sec"), 3: ("video_name", "sec", "object_count")}
    logger.info("Consulta tipo %s: %s filas", frame.type, len(rows))
    return [dict(zip(keys[frame.type], row)) for row in rows]
