"""Cyber Samurai character - Laser Slash."""
from .base import create_character

CHARACTER = create_character(
    name="CYBER",
    hp=170,
    speed=5.5,
    char_type="cyber_samurai",
    icon="⚔️",
    ult="LASER SLASH",
    subtitle="Laser Blade",
    border_color="#00ccff",
    name_color="text-cyan-400",
)
