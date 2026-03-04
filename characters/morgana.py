"""Morgana character - Grimoire Blast."""
from .base import create_character

CHARACTER = create_character(
    name="MORGANA",
    hp=185,
    speed=6,
    char_type="morgana",
    icon="📖",
    ult="GRIMOIRE BLAST",
    subtitle="Pink Witch",
    border_color="#ff69b4",
    name_color="text-pink-400",
)
