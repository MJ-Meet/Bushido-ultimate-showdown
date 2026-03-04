"""Viper character - Phantom Gaze."""
from .base import create_character

CHARACTER = create_character(
    name="VIPER",
    hp=150,
    speed=5,
    char_type="viper",
    icon="🗡️",
    ult="PHANTOM GAZE",
    subtitle="Sniper Elite",
    border_color="#ff0055",
    name_color="text-rose-500",
)
