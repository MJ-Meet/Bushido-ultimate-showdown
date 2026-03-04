"""Neko Bot character - Mecha Barrage."""
from .base import create_character

CHARACTER = create_character(
    name="NEKO",
    hp=120,
    speed=8.0,
    char_type="neko_bot",
    icon="🐱",
    ult="MECHA BARRAGE",
    subtitle="Mecha Support",
    border_color="#ff8800",
    name_color="text-orange-400",
)
