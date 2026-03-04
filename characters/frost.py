"""Frost character - Blizzard Burial."""
from .base import create_character

CHARACTER = create_character(
    name="FROST",
    hp=180,
    speed=4.5,
    char_type="frost",
    icon="❄️",
    ult="BLIZZARD BURIAL",
    subtitle="Absolute Zero",
    border_color="#00ffff",
    name_color="text-cyan-300",
)
