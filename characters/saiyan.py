"""Saiyan character - Kamehameha."""
from .base import create_character

CHARACTER = create_character(
    name="SAIYAN",
    hp=180,
    speed=4.5,
    char_type="goku",
    icon="🐉",
    ult="KAMEHAMEHA",
    subtitle="Spirit Bomb",
)
