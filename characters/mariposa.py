"""Mariposa character - Solar Dance."""
from .base import create_character

CHARACTER = create_character(
    name="MARIPOSA",
    hp=195,
    speed=7,
    char_type="mariposa",
    icon="🦋",
    ult="SOLAR DANCE",
    subtitle="Carnival Fighter",
    border_color="#9932cc",
    name_color="text-purple-400",
)
