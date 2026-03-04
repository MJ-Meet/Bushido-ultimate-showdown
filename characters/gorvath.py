"""Gorvath character - Earthbreaker."""
from .base import create_character

CHARACTER = create_character(
    name="GORVATH",
    hp=300,
    speed=2.8,
    char_type="gorvath",
    icon="🧌",
    ult="EARTHBREAKER",
    subtitle="Earthbreaker",
    border_color="#2e8b57",
    name_color="text-green-500",
)
