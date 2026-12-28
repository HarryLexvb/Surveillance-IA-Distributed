"""Modelos de entrada. Solo se aceptan valores que caben en una lista permitida."""
from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, model_validator

ENVIRONMENT_PATTERN = r"^[a-z][a-z_]{0,31}$"
OBJECT_PATTERN = r"^[a-z][a-z ]{0,31}$"
VIDEO_PATTERN = r"^[A-Za-z0-9_-]{1,80}$"

Color = Literal[
    "red", "green", "blue", "yellow", "cyan", "magenta", "black", "white", "gray",
    "orange", "pink", "purple", "brown", "lime", "teal", "olive", "navy", "maroon",
    "gold", "silver",
]
Proximity = Literal["near", "middle", "far"]


class FrameCharacteristics(BaseModel):
    """
    Tipo 1 (escenario): environment_type
    Tipo 2 (objeto): object_name y, opcionalmente, color y proximity
    Tipo 3 (prioridad): object_name
    """

    model_config = ConfigDict(extra="forbid")

    type: Literal[1, 2, 3]
    video_name: Optional[str] = Field(default=None, pattern=VIDEO_PATTERN)
    environment_type: Optional[str] = Field(default=None, pattern=ENVIRONMENT_PATTERN)
    object_name: Optional[str] = Field(default=None, pattern=OBJECT_PATTERN)
    color: Optional[Color] = None
    proximity: Optional[Proximity] = None

    @model_validator(mode="after")
    def require_fields_for_type(self):
        if self.type == 1 and not self.environment_type:
            raise ValueError("environment_type es obligatorio para el tipo 1")
        if self.type in (2, 3) and not self.object_name:
            raise ValueError("object_name es obligatorio para los tipos 2 y 3")
        return self
