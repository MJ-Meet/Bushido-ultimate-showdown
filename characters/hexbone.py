"""Hexbone character - Cursed Arcana."""
from .base import create_character

CHARACTER = create_character(
    name="HEXBONE",
    hp=110,
    speed=6.5,
    char_type="hexbone",
    icon="💀",
    ult="CURSED ARCANA",
    subtitle="Cursed Arcana",
    border_color="#800080",
    name_color="text-purple-500",
)
