"""Seraphina character - Celestial Beam."""
from .base import create_character

CHARACTER = create_character(
    name="SERAPHINA",
    hp=150,
    speed=6,
    char_type="seraphina",
    icon="✨",
    ult="CELESTIAL BEAM",
    subtitle="High Priestess",
    border_color="#4169e1",
    name_color="text-blue-300",
)
