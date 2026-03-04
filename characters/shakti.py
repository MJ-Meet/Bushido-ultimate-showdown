"""Shaktimaan character - Surya Blast."""
from .base import create_character

CHARACTER = create_character(
    name="SHAKTIMAAN",
    hp=220,
    speed=7.0,
    char_type="shakti",
    icon="☀️",
    ult="SURYA BLAST",
    subtitle="Solar Sentinel",
    border_color="#ffd700",
    name_color="text-yellow-500",
)
