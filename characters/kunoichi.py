"""Kunoichi character - Petal Storm."""
from .base import create_character

CHARACTER = create_character(
    name="KUNOICHI",
    hp=155,
    speed=7.5,
    char_type="female_ninja",
    icon="🌸",
    ult="PETAL STORM",
    subtitle="Petal Storm",
    border_color="#ff66aa",
    name_color="text-pink-400",
)
