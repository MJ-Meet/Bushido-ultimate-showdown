"""Aqualis Virex character - Aqua Spiral."""
from .base import create_character

CHARACTER = create_character(
    name="AQUALIS VIREX",
    hp=160,
    speed=6.5,
    char_type="aqualis",
    icon="🌊",
    ult="AQUA SPIRAL",
    subtitle="Fluid Striker",
    border_color="#00bfff",
    name_color="text-sky-400",
)
