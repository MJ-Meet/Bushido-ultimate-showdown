"""Kaira character - Shadow Dance."""
from .base import create_character

CHARACTER = create_character(
    name="KAIRA",
    hp=165,
    speed=8.5,
    char_type="kaira",
    icon="🩸",
    ult="SHADOW DANCE",
    subtitle="Shadow Assassin",
    border_color="#d100d1",
    name_color="text-fuchsia-500",
)
