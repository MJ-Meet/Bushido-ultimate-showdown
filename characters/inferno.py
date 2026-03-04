"""Inferno character - Hellfire Eruption."""
from .base import create_character

CHARACTER = create_character(
    name="INFERNO",
    hp=185,
    speed=5.5,
    char_type="inferno",
    icon="🔥",
    ult="HELLFIRE ERUPTION",
    subtitle="Hellfire",
    border_color="#ff4400",
    name_color="text-orange-500",
)
