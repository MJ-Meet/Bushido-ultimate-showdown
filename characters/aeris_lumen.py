"""Aeris Lumen character - Lumen Rift."""
from .base import create_character

CHARACTER = create_character(
    name="AERIS LUMEN",
    hp=198,
    speed=8.6,
    char_type="aeris_lumen",
    icon="💠",
    ult="LUMEN RIFT",
    subtitle="Lumen Rift",
    border_color="#7fd6ff",
    name_color="text-sky-300",
    glow=0,
)
