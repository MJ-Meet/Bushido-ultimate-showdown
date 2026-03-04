"""Vex'Kor character - Swarm Protocol."""
from .base import create_character

CHARACTER = create_character(
    name="VEX\u2019KOR",
    hp=160,
    speed=9.5,
    char_type="vexkor",
    icon="🐜",
    ult="SWARM PROTOCOL",
    subtitle="Swarm Protocol",
    border_color="#ff2222",
    name_color="text-red-400",
    stealth=0,
)
